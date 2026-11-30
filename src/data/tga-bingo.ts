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
  'Keighley wears a t-shirt with a blazer',
  'Keighley hugs Kojima',
  'Keighley chats to a puppet',
  'Geoff: "I\'ve already played it"',
  'Geoff: "One more thing…"',
  'Geoff brags about viewer numbers',
  'Summer Game Fest plug',
  'Geoff fucks up his autocue',
  'Geoff gets roasted on his own stage',
  '"And it\'s available… tonight!"',
  'Reveal teased for "later tonight"',

  // Speeches & winners
  '"Wrap it up" music plays',
  'Winner thanks mum',
  'Speech read off a phone',
  'Speech with on-stage interpreter',
  'Winner cries on stage',
  'Esports awards rushed through',
  'Speech mentions layoffs/unions',
  'Winner thanks Geoff by name',
  'Phantom Blade Zero wins anything',
  'Indie game beats AAA favourite',
  'One game wins 4+ awards',
  'Winner accepts by video',

  // Trailers & reveals
  'Half-Life 3 revealed',
  '"3" logo that isn\'t Half-Life 3',
  'New Kojima footage',
  'Silksong DLC',
  'New FromSoft game news',
  'Soulslike from Korean or Chinese studio',
  'Trailer ends "Coming 2027"',
  'Trailer with no release date',
  'All-CGI trailer with no gameplay',
  'Remake or remaster revealed',
  'Sonic shows up',
  'Gacha slop trailer',
  'Hero shooter nobody wants',
  'Extraction shooter nobody wants',
  'Witcher IV footage',
  'Elder Scrolls VI mentioned',
  'Switch 2 exclusive',
  'Doomed live-service game',
  'Slowed-down cover of famous song',
  'Movie or TV adaptation trailer',
  'Star Wars game',
  'Fable gets release date',
  'Persona 6 revealed',

  // Ads & sponsorship
  'Non-gaming ad (razor, car, snack)',
  'Free skin / in-game item plug',
  'Award "presented by" a sponsor',
  'Disney+ gets a shout-out',
  'Roblox gets a shout-out',
  'Fortnite collab announced',
  'Giveaway or contest plug',

  // Celebrities & cameos
  'Celeb who\'s clearly never played game',
  'A Muppet appears',
  'Miss Piggy mentioned',
  'Kojima gets standing ovation',
  'Kojima appears with a Hollywood actor',
  'Sam Lake on stage',
  'Christopher Judge appears',
  'Musician with no game link performs',
  'Streamer in a skit',
  'Someone in full costume on stage',

  // Running jokes
  'Joke about GTA 6\'s delays',
  'GTA 6 PC version announced',
  'Silksong joke',
  'Clair Obscur\'s record mentioned',
  'Orchestra plays GOTY medley',
  'Someone plays an ocarina',

  // Audience & stage chaos
  'Stage invader',
  'Mic fail',
  'Crowd boos something',
  'One fan screams too loud/annoyingly',
  'Fog machine or pyro',
  'Live dance number',
  'Camera catches someone on their phone',
  'Stream dies',
  'Show runs over 3.5 hours'
];
