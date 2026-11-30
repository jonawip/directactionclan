// Deterministic bingo cards: the same name always gets the same card,
// so nobody can reroll for a better one and a shared link proves a card.

export const GRID_SIZE = 5;
export const CELL_COUNT = GRID_SIZE * GRID_SIZE;
export const CENTRE_INDEX = Math.floor(CELL_COUNT / 2);

export function normaliseName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

// cyrb53: small, well-distributed string hash. Returns a 53-bit integer.
function cyrb53(str: string, seed = 0): number {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Card {
  /** 25 squares in reading order; the centre is the free space. */
  cells: string[];
  /** Short code shown on the card so two people can tell cards apart at a glance. */
  code: string;
}

export function buildCard(name: string, pool: readonly string[], freeSpace: string, salt: string): Card {
  const needed = CELL_COUNT - 1;
  if (pool.length < needed) {
    throw new Error(`Bingo pool needs at least ${needed} squares, has ${pool.length}`);
  }
  const hash = cyrb53(`${salt}:${normaliseName(name)}`);
  const rand = mulberry32(hash % 4294967296);

  // Fisher–Yates over a copy, then take the first 24.
  const deck = [...pool];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const picked = deck.slice(0, needed);
  const cells = [...picked.slice(0, CENTRE_INDEX), freeSpace, ...picked.slice(CENTRE_INDEX)];
  const code = Math.floor(hash / 4294967296).toString(16).toUpperCase().padStart(4, '0').slice(-4);
  return { cells, code };
}

/** Every row, column and both diagonals, as lists of cell indices. */
export const LINES: number[][] = (() => {
  const lines: number[][] = [];
  const range = [...Array(GRID_SIZE).keys()];
  for (const r of range) lines.push(range.map((c) => r * GRID_SIZE + c));
  for (const c of range) lines.push(range.map((r) => r * GRID_SIZE + c));
  lines.push(range.map((i) => i * GRID_SIZE + i));
  lines.push(range.map((i) => i * GRID_SIZE + (GRID_SIZE - 1 - i)));
  return lines;
})();

export function completedLines(marked: ReadonlySet<number>): number[][] {
  return LINES.filter((line) => line.every((i) => marked.has(i)));
}
