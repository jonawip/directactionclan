import Link from "next/link";
import { MemberRank } from "@/components/MemberRank";
import type { MemberStats } from "@/lib/gamification/ranks";
import { uiCopy } from "@/lib/ui/copy";
import type { RsvpWithProfile } from "@/types/domain";

type Props = {
  maxPlayers: number;
  rsvps: RsvpWithProfile[];
  /** "card" is the compact row of circles on a feed card; "default" is the full player list. */
  variant?: "default" | "card";
  memberStats?: Map<string, MemberStats>;
};

export function SlotGrid({
  maxPlayers,
  rsvps,
  variant = "default",
  memberStats,
}: Props) {
  const slots = Array.from({ length: maxPlayers }, (_, i) => rsvps[i] ?? null);
  const label = uiCopy.sessionCard.slotFilledAria(rsvps.length, maxPlayers);

  if (variant === "card") {
    return (
      <ul className="slot-dots" aria-label={label}>
        {slots.map((rsvp, index) =>
          rsvp ? (
            <li
              key={rsvp.user_id}
              className="slot-dot slot-dot--filled"
              title={playerName(rsvp)}
            >
              <Avatar rsvp={rsvp} size={36} />
            </li>
          ) : (
            <li
              key={`empty-${index}`}
              className="slot-dot slot-dot--empty"
              title={uiCopy.sessionCard.slotAvailable}
            >
              <span aria-hidden>+</span>
            </li>
          ),
        )}
      </ul>
    );
  }

  return (
    <ul className="slot-grid" aria-label={label}>
      {slots.map((rsvp, index) =>
        rsvp ? (
          <li key={rsvp.user_id} className="slot-grid-item slot-grid-item--filled">
            <span className="slot-dot slot-dot--filled" aria-hidden>
              <Avatar rsvp={rsvp} size={40} />
            </span>
            <span className="slot-grid-player">
              <span className="slot-grid-name">
                {rsvp.profiles.handle ? (
                  <Link href={`/profile/${rsvp.profiles.handle}`}>
                    @{rsvp.profiles.handle}
                  </Link>
                ) : (
                  rsvp.profiles.display_name
                )}
              </span>
              {memberStats?.get(rsvp.user_id) && (
                <MemberRank
                  stats={memberStats.get(rsvp.user_id)!}
                  variant="compact"
                />
              )}
            </span>
          </li>
        ) : (
          <li key={`empty-${index}`} className="slot-grid-item slot-grid-item--empty">
            <span className="slot-dot slot-dot--empty" aria-hidden>
              +
            </span>
            <span className="slot-grid-empty-label">
              {uiCopy.sessionCard.slotAvailable}
            </span>
          </li>
        ),
      )}
    </ul>
  );
}

function playerName(rsvp: RsvpWithProfile): string {
  return rsvp.profiles.handle
    ? `@${rsvp.profiles.handle}`
    : rsvp.profiles.display_name;
}

function Avatar({ rsvp, size }: { rsvp: RsvpWithProfile; size: number }) {
  if (rsvp.profiles.avatar_url) {
    return <img src={rsvp.profiles.avatar_url} alt="" width={size} height={size} />;
  }
  return <>{(rsvp.profiles.display_name[0] ?? "?").toUpperCase()}</>;
}
