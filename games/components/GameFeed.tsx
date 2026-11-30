import Link from "next/link";
import { GameCard } from "@/components/GameCard";
import { uiCopy } from "@/lib/ui/copy";
import type { GameWithRsvps } from "@/types/domain";

type Props = {
  games: GameWithRsvps[];
  viewerTimezone: string;
};

export function GameFeed({ games, viewerTimezone }: Props) {
  if (games.length === 0) {
    return (
      <section className="empty-state">
        <p className="empty-state-title">{uiCopy.feed.emptyTitle}</p>
        <p>{uiCopy.feed.emptyBody}</p>
        <Link href="/games/new" className="btn btn-primary">
          {uiCopy.nav.postGame}
        </Link>
      </section>
    );
  }

  return (
    <section className="game-feed" aria-label={uiCopy.feed.listLabel}>
      {games.map((game) => (
        <GameCard key={game.id} game={game} viewerTimezone={viewerTimezone} />
      ))}
    </section>
  );
}
