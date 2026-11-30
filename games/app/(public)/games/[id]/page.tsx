import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GameName } from "@/components/GameName";
import { LocalTime } from "@/components/LocalTime";
import { MemberRank } from "@/components/MemberRank";
import { SlotGrid } from "@/components/SlotGrid";
import { fetchMemberStatsBatch } from "@/lib/gamification/stats";
import { getOptionalUser } from "@/lib/auth/require";
import { displayActivity, findActivity, findGame } from "@/lib/games/catalogue";
import { fetchGameById, fetchUpcomingGames } from "@/lib/games/queries";
import { gamesOverlap } from "@/lib/games/rules";
import { renderSimpleMarkdown } from "@/lib/markdown";
import { createClient } from "@/lib/supabase/server";
import { statusLabel, uiCopy } from "@/lib/ui/copy";
import { GameActions } from "./GameActions";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://games.directaction.monster";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const game = await fetchGameById(supabase, id);

  if (!game) {
    return { title: "Game not found" };
  }

  const gameDef = findGame(game.game_slug);
  const activity = findActivity(game.game_slug, game.activity_slug);
  const shownActivity = displayActivity(game.game_slug, game.activity_slug);
  const title = `${game.title} · ${gameDef?.name ?? "Direct Action Games"}`;
  const description = [
    shownActivity?.name,
    gameDef?.name,
    `Hosted by ${game.creator.display_name}`,
  ]
    .filter(Boolean)
    .join(" · ");

  // Game art where the activity has some, otherwise the site's share card.
  const heroPath = activity?.heroSrc;
  const images = heroPath
    ? [{ url: `${siteUrl}${heroPath}`, alt: game.title }]
    : [
        {
          url: `${siteUrl}/images/og/direct-action-games.jpg`,
          width: 1200,
          height: 630,
          alt: "Direct Action Games. Post a game. Find a crew.",
        },
      ];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${siteUrl}/games/${id}`,
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const user = await getOptionalUser();
  const game = await fetchGameById(supabase, id);

  if (!game) {
    notFound();
  }

  let timezone = "Europe/London";
  let userId: string | null = null;
  if (user) {
    userId = user.id;
    const { data: profile } = await supabase
      .from("profiles")
      .select("timezone")
      .eq("id", user.id)
      .single();
    if (profile?.timezone) {
      timezone = profile.timezone;
    }
  }

  const gameDef = findGame(game.game_slug);
  const activity = displayActivity(game.game_slug, game.activity_slug);
  const isOwner = userId === game.created_by;
  const hasJoined = userId
    ? game.rsvps.some((r) => r.user_id === userId)
    : false;

  let conflictWarning: string | null = null;
  if (userId && hasJoined === false) {
    const myGames = await fetchUpcomingGames(supabase, {});
    const overlapping = myGames.filter(
      (g) =>
        g.id !== game.id &&
        g.rsvps.some((r) => r.user_id === userId) &&
        gamesOverlap(g, game),
    );
    if (overlapping.length > 0) {
      conflictWarning = uiCopy.detail.scheduleConflict(overlapping.length);
    }
  }

  const otherRsvps = game.rsvps.filter((r) => r.user_id !== game.created_by);
  const canEditCore = otherRsvps.length === 0;

  const crewIds = [...new Set(game.rsvps.map((r) => r.user_id))];
  const memberStats = await fetchMemberStatsBatch(supabase, crewIds);
  const hostStats = memberStats.get(game.created_by);

  return (
    <article>
      <header className="page-header">
        <p className="page-kicker">
          {gameDef && <GameName gameSlug={game.game_slug} />}
          {activity && (
            <>
              <span aria-hidden>·</span>
              <span>{activity.name}</span>
            </>
          )}
        </p>
        <h1 className="page-heading">
          {game.title}
        </h1>
        <p className="page-when">
          <LocalTime iso={game.starts_at} timezone={timezone} />
        </p>
        <p className="page-meta">
          <span>
            {uiCopy.detail.hostedBy}{" "}
            {game.creator.handle ? (
              <Link href={`/profile/${game.creator.handle}`}>
                @{game.creator.handle}
              </Link>
            ) : (
              game.creator.display_name
            )}
          </span>
          {hostStats && <MemberRank stats={hostStats} variant="compact" />}
          <span aria-hidden>·</span>
          <span>{uiCopy.detail.duration(game.duration_minutes)}</span>
          <span aria-hidden>·</span>
          <span>{uiCopy.detail.status(statusLabel(game.status))}</span>
        </p>
      </header>

      {conflictWarning && (
        <p
          role="status"
          className="detail-section border border-[var(--pink)] text-[var(--pink)] p-4"
        >
          {conflictWarning}
        </p>
      )}

      {game.status === "cancelled" && game.cancelled_reason && (
        <p className="detail-section text-[var(--fg-faint)]">
          {uiCopy.detail.cancelled(game.cancelled_reason)}
        </p>
      )}

      {game.description && (
        <MarkdownBlock
          className="detail-section prose-safe text-[var(--fg-dim)]"
          html={renderSimpleMarkdown(game.description)}
        />
      )}

      <section className="detail-section sheet" aria-labelledby="players-title">
        <div className="sheet-head">
          <h2 id="players-title" className="sheet-title">
            {uiCopy.detail.players}
          </h2>
          <span className="sheet-count">
            {game.rsvps.length} of {game.max_players}
          </span>
        </div>
        <SlotGrid
          maxPlayers={game.max_players}
          rsvps={game.rsvps}
          memberStats={memberStats}
        />
        <GameActions
          gameId={game.id}
          isOwner={isOwner}
          hasJoined={hasJoined}
          status={game.status}
          isAuthed={!!userId}
          canEditCore={canEditCore}
          timezone={timezone}
          gameSlug={game.game_slug}
          activitySlug={game.activity_slug}
          initial={{
            title: game.title,
            description: game.description,
            startsAt: game.starts_at,
            durationMinutes: game.duration_minutes,
            maxPlayers: game.max_players,
          }}
        />
      </section>
    </article>
  );
}

function MarkdownBlock({
  className,
  html,
}: {
  className?: string;
  html: string;
}) {
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
