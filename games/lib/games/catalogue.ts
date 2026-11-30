import type { AccentColour } from "@/types/domain";
import { d2HeroForActivity } from "@/lib/games/d2-assets";

export type ActivityTemplate = {
  slug: string;
  name: string;
  defaultMaxPlayers: number;
  /** Only used for the image on Discord announcements; the site itself shows no game art. */
  heroSrc?: string;
  description?: string;
};

export type GameDefinition = {
  slug: string;
  name: string;
  accent: AccentColour;
  activities: ActivityTemplate[];
};

const HERO_BASE = "/images/games";

export const GAMES: GameDefinition[] = [
  {
    slug: "final-fantasy-14",
    name: "Final Fantasy 14",
    accent: "cyan",
    // One mode only, so no mode picker or label: say what you're running in the title.
    activities: [
      {
        slug: "ff14-any",
        name: "Any duty",
        defaultMaxPlayers: 8,
      },
    ],
  },
  {
    slug: "marathon",
    name: "Marathon",
    accent: "acid",
    activities: [
      {
        slug: "marathon-trio",
        name: "Trios",
        defaultMaxPlayers: 3,
        heroSrc: `${HERO_BASE}/marathon-trios.png`,
      },
      {
        slug: "marathon-duo",
        name: "Duos",
        defaultMaxPlayers: 2,
        heroSrc: `${HERO_BASE}/marathon-duos.png`,
      },
    ],
  },
  {
    slug: "deadlock",
    name: "Deadlock",
    accent: "acid",
    activities: [
      {
        slug: "deadlock-match",
        name: "Match",
        defaultMaxPlayers: 6,
      },
    ],
  },
  {
    slug: "destiny2",
    name: "Destiny 2",
    accent: "pink",
    activities: [
      {
        slug: "d2-raid",
        name: "Raid",
        defaultMaxPlayers: 6,
        heroSrc: d2HeroForActivity("d2-raid")!,
        description:
          "Six-player. Name the raid in the title (e.g. The Desert Perpetual, Salvation's Edge, King's Fall, Vault of Glass, Last Wish).",
      },
      {
        slug: "d2-dungeon",
        name: "Dungeon",
        defaultMaxPlayers: 3,
        heroSrc: d2HeroForActivity("d2-dungeon")!,
        description:
          "Three-player. Sundered Doctrine, Equilibrium, Vesper's Host, Warlord's Ruin, and the rest of the catalogue.",
      },
    ],
  },
  {
    slug: "friendslop",
    name: "Anything else",
    accent: "pink",
    activities: [
      {
        slug: "friendslop-any",
        name: "Whatever's on",
        defaultMaxPlayers: 8,
        heroSrc: `${HERO_BASE}/friendslop.png`,
      },
    ],
  },
];

export function findGame(gameSlug: string) {
  return GAMES.find((g) => g.slug === gameSlug);
}

export function findActivity(gameSlug: string, activitySlug: string) {
  const game = findGame(gameSlug);
  return game?.activities.find((a) => a.slug === activitySlug);
}

/** Whether a game offers a choice of mode. Single-mode games never show one. */
export function hasModeChoice(gameSlug: string) {
  return (findGame(gameSlug)?.activities.length ?? 0) > 1;
}

/** The activity to show next to the game name, or undefined when there's no choice to show. */
export function displayActivity(gameSlug: string, activitySlug: string) {
  return hasModeChoice(gameSlug) ? findActivity(gameSlug, activitySlug) : undefined;
}

export function accentCssVar(accent: AccentColour): string {
  const map: Record<AccentColour, string> = {
    acid: "var(--acid)",
    pink: "var(--pink)",
    cyan: "var(--cyan)",
  };
  return map[accent];
}
