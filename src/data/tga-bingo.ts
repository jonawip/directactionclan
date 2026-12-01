// The Game Awards 2026 watch-along bingo.
// Bump `salt` for a new year so everyone gets fresh cards.
//
// Keep squares short so they fit a 5-wide grid on a phone, and nothing that
// chat can make happen on its own. A card needs at least 24 squares in the pool.

export const TGA_BINGO = {
  salt: 'tga-2026',
  freeSpace: 'GTA 6 wins an award'
} as const;

export const TGA_BINGO_POOL: readonly string[] = [
  'Half Life 3',
  'A 3 That Is Not Half Life',
  'Geoff Baits Us',
  '"We\'re Just Getting Started"',
  'Kojima',
  '"Available Right Now!"',
  'KH4',
  'Anime Honkers',
  'Oscar Winner on Stage',
  'Hamfisted Advert Segue',
  'FF7R-3',
  'Geoff Is Interrupted',
  'Layoffs Mentioned',
  'Witcher 4',
  'Speech Played Off',
  'Developer Destroys Own Cred',
  'Persona 6',
  'Tears On Stage',
  'Crowd Boos',
  'Stage Invasion (planned or unplanned)',
  'Remake Announced',
  'All-CGI trailer',
  'Korean Parryslop',
  'Quirk Chungus Moment',
  'MISS PIGGY',
  'Live Dance Number',
  'KOTOR Remake',
  'Fog Machine/Pyro',
  'One Guy Goes Crazy',
  'Ocarina',
  'Autocue Fail',
  'Mic Fail',
  'Fort and/or Nite',
  'Streamer Skit',
  'Max Payne',
  'Full Costume Onstage',
  'Sam Lake',
  'Giveaway/contest plug',
  'NEW TV/Movie adaptation',
  'GTA6 PC Release Date',
  'Slow Song Cover',
  'Gacha',
  'Sonic The Hedgehog',
  'Extraction Shooter',
  'Trailer Without Release Date',
  'Indie Game Wins Non-Indie Category'
];
