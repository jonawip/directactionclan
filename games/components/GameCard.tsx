import Link from "next/link";
import { formatInTimeZone } from "date-fns-tz";
import { displayActivity } from "@/lib/games/catalogue";
import { GameName } from "@/components/GameName";
import { LocalTime } from "@/components/LocalTime";
import { SlotGrid } from "@/components/SlotGrid";
import { statusLabel, uiCopy } from "@/lib/ui/copy";
import type { GameWithRsvps } from "@/types/domain";

type Props = {
  game: GameWithRsvps;
  viewerTimezone: string;
};

function statusClass(status: string): string {
  switch (status) {
    case "open":
      return "status-open";
    case "full":
      return "status-full";
    case "cancelled":
      return "status-cancelled";
    default:
      return "";
  }
}

/** One game in the feed, laid out like a printed handbill: date block, then the details. */
export function GameCard({ game, viewerTimezone }: Props) {
  const activity = displayActivity(game.game_slug, game.activity_slug);
  const titleId = `session-${game.id}-title`;
  const starts = new Date(game.starts_at);
  // Formatted in an explicit timezone, so server and browser always agree.
  const at = (pattern: string) => formatInTimeZone(starts, viewerTimezone, pattern);

  return (
    <article className="session-card">
      <Link
        href={`/games/${game.id}`}
        className="session-card-link"
        aria-labelledby={titleId}
      >
        <span className="session-card-date" aria-hidden>
          <span className="session-card-date-small">{at("EEE")}</span>
          <span className="session-card-date-day">{at("d")}</span>
          <span className="session-card-date-small">
            {at("MMM")} · {at("HH:mm")}
          </span>
        </span>

        <div className="session-card-body">
          <div className="session-card-meta-row">
            <p className="session-card-game-meta">
              <GameName gameSlug={game.game_slug} />
              {activity && (
                <>
                  <span aria-hidden> · </span>
                  <span>{activity.name}</span>
                </>
              )}
            </p>
            <span className={`status-pill ${statusClass(game.status)}`}>
              {statusLabel(game.status)}
            </span>
          </div>

          <h2 id={titleId} className="session-card-title">
            {game.title}
          </h2>

          <p className="session-card-schedule">
            <LocalTime
              iso={game.starts_at}
              timezone={viewerTimezone}
              variant="inline"
            />
          </p>

          <p className="session-card-host">
            {uiCopy.sessionCard.hostedBy}{" "}
            <span className="session-card-host-name">
              {game.creator.handle
                ? `@${game.creator.handle}`
                : game.creator.display_name}
            </span>
          </p>

          <SlotGrid
            maxPlayers={game.max_players}
            rsvps={game.rsvps}
            variant="card"
          />
        </div>
      </Link>
    </article>
  );
}
