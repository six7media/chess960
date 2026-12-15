// Chess960 starting positions, numbered 0-959 by the Scharnagl scheme (518 is standard chess).

export const POSITION_COUNT = 960;

// The ten ways to place two knights among the five squares left after bishops and queen.
const KNIGHT_PLACEMENTS = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]] as const;

/** White's back rank from the a-file to the h-file, for example `RNBQKBNR`. */
export function backRank(positionNumber: number): string {
  if (!Number.isInteger(positionNumber) || positionNumber < 0 || positionNumber >= POSITION_COUNT) {
    throw new RangeError(`Chess960 position number must be 0-${POSITION_COUNT - 1}`);
  }
  const rank: string[] = new Array<string>(8).fill('');
  const empty = () => rank.flatMap((piece, file) => (piece === '' ? [file] : []));

  let n = positionNumber;
  rank[(n % 4) * 2 + 1] = 'B'; // light-squared bishop: b, d, f or h
  n = Math.floor(n / 4);
  rank[(n % 4) * 2] = 'B'; // dark-squared bishop: a, c, e or g
  n = Math.floor(n / 4);
  rank[empty()[n % 6]!] = 'Q';
  n = Math.floor(n / 6);

  const free = empty();
  const [first, second] = KNIGHT_PLACEMENTS[n]!;
  rank[free[first]!] = 'N';
  rank[free[second]!] = 'N';
  // Rook, king, rook fill what is left in that order, so the king always stands between the rooks.
  empty().forEach((file, i) => { rank[file] = i === 1 ? 'K' : 'R'; });
  return rank.join('');
}

/** Starting FEN, with castling rights written as rook files (Shredder-FEN) so they are never ambiguous. */
export function startFen(positionNumber: number): string {
  const white = backRank(positionNumber);
  const rookFiles = [...white].flatMap((piece, file) => (piece === 'R' ? ['abcdefgh'[file]!] : [])).reverse().join('');
  return `${white.toLowerCase()}/pppppppp/8/8/8/8/PPPPPPPP/${white} w ${rookFiles.toUpperCase()}${rookFiles} - 0 1`;
}

/** A uniformly random integer in [0, bound), from the browser's cryptographic generator. */
export function randomInt(bound: number): number {
  const limit = Math.floor(0x1_0000_0000 / bound) * bound; // reject the uneven tail
  const buffer = new Uint32Array(1);
  let value: number;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0]!;
  } while (value >= limit);
  return value % bound;
}

/** A random position number; `except` is never returned, so a shuffle always changes the board. */
export function randomPositionNumber(except?: number, pick: (bound: number) => number = randomInt): number {
  if (except === undefined) return pick(POSITION_COUNT);
  const n = pick(POSITION_COUNT - 1);
  return n >= except ? n + 1 : n;
}
