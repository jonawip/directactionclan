// The Game Awards 2026 watch-along bingo.
// Bump `salt` for a new year so everyone gets fresh cards.
//
// The pool is drawn from the jokes that come back every year: fan bingo cards
// (BingoBaker 2023–2026), Kotaku's TGA history and recaps, Know Your Meme, PC Gamer,
// plus this year's nominee list. Keep squares short (aim for under ~34 characters)
// so they fit a 5-wide grid on a phone. Nothing that chat can make happen on its own.

export const TGA_BINGO = {
  salt: 'tga-2026',
  freeSpace: 'GTA 6 wins an award'
} as const;

export const TGA_BINGO_POOL: readonly string[] = [
  // Geoff
  'Keighley wears trainers with a suit',
  'Geoff: T-shirt under a blazer',
  'Geoff hugs Kojima',
  'Geoff chats to a puppet or minifig',
  'Geoff: "I\'ve already played it"',
  'Geoff: "One more thing…"',
  'Geoff brags about viewer numbers',
  'Summer Game Fest plug',
  'Geoff fluffs his autocue',
  'Geoff gets roasted on his own stage',
  '"And it\'s available… tonight!"',
  'A reveal teased for "later tonight"',

  // Speeches & winners
  '"Wrap it up" music or prompt',
  'Winner thanks their mum',
  'Speech read off a phone',
  'Speech with an on-stage interpreter',
  'Winner cries on stage',
  'Award given out in a 10-sec montage',
  'Esports awards rushed through',
  'Speech mentions layoffs or unions',
  'Winner thanks Geoff by name',
  'Ocarina of Time remake wins',
  'Phantom Blade Zero wins anything',
  'Indie beats a AAA favourite',
  'iShowSpeed wins Content Creator',
  'One game wins 4+ awards',
  'Winner accepts by video link',

  // Trailers & reveals
  'Half-Life 3 actually revealed',
  'A "3" logo that isn\'t Half-Life 3',
  'New Kojima footage',
  'Silksong DLC shows up',
  'New FromSoft game news',
  'Soulslike from a Chinese studio',
  'Trailer ends "Coming 2027"',
  'Trailer with no release date',
  'All-CGI trailer, zero gameplay',
  'Shadow drop: "Out now!"',
  'Remake or remaster revealed',
  'Sonic shows up',
  'Gacha / Hoyoverse trailer',
  'Hero shooter nobody asked for',
  'Extraction shooter reveal',
  'Witcher IV footage',
  'Elder Scrolls VI mentioned',
  'Switch 2 exclusive revealed',
  'Show closes on a live-service game',
  'Slowed-down cover of a famous song',
  'Movie or TV adaptation trailer',
  'Star Wars game appears',
  'Fable gets a release date',
  'Resident Evil trailer (again)',
  'Persona 6 revealed',

  // Ads & sponsorship
  'Doritos or Mountain Dew on screen',
  'Non-gaming ad (razor, car, snack)',
  'Free skin / in-game item plug',
  '"Vote now" QR code on screen',
  'Award "presented by" a sponsor',
  'Disney+ gets a shout-out',
  'Roblox gets a shout-out',
  'Fortnite collab announced',
  'Giveaway or contest plug',

  // Celebrities & cameos
  'Celeb who\'s clearly never played it',
  'Vin Diesel appears',
  'A Muppet appears',
  'Miss Piggy mentioned',
  'Kojima gets a standing ovation',
  'Kojima with a Hollywood actor',
  'Josef Fares grabs the mic',
  'Flute Guy returns',
  'Sam Lake on stage',
  'Christopher Judge appears',
  'Musician with no game link performs',
  'Streamer appears in a skit',
  'Someone in full costume on stage',

  // Running jokes
  'Bill Clinton kid referenced',
  'Joke about GTA 6\'s delays',
  'GTA 6 PC version announced',
  'Silksong "took 7 years" joke',
  'Clair Obscur\'s record mentioned',
  'Orchestra plays the GOTY medley',
  'Someone plays an ocarina',

  // Audience & stage chaos
  'Stage invader',
  'Mic or audio fails',
  'Crowd boos something',
  'One fan screams way too loud',
  'Fog machine or pyro',
  'Live dance number',
  'Camera catches someone on their phone',
  'Stream buffers or dies',
  'Show runs past 3.5 hours'
];
