import { findGame } from "@/lib/games/catalogue";

type Props = {
  gameSlug: string;
  className?: string;
};

/** A game's display name. Falls back to the stored slug for games no longer in the catalogue. */
export function GameName({ gameSlug, className = "" }: Props) {
  const game = findGame(gameSlug);
  return <span className={className}>{game?.name ?? gameSlug}</span>;
}
