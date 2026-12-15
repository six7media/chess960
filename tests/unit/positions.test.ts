import { describe, expect, it } from 'vitest';
import { Chess } from 'chessops/chess';
import { perft } from 'chessops/debug';
import { parseFen } from 'chessops/fen';
import { POSITION_COUNT, backRank, randomInt, randomPositionNumber, startFen } from '../../src/positions';

const all = Array.from({ length: POSITION_COUNT }, (_, n) => backRank(n));

describe('backRank', () => {
  it('gives 960 different arrangements', () => {
    expect(new Set(all).size).toBe(960);
  });

  it('gives only legal Chess960 arrangements', () => {
    for (const rank of all) {
      expect([...rank].sort().join('')).toBe('BBKNNQRR');
      const bishops = [rank.indexOf('B'), rank.lastIndexOf('B')];
      expect((bishops[0]! + bishops[1]!) % 2, `${rank}: bishops on opposite colours`).toBe(1);
      const king = rank.indexOf('K');
      expect(rank.indexOf('R') < king && king < rank.lastIndexOf('R'), `${rank}: king between rooks`).toBe(true);
    }
  });

  it('follows the standard numbering', () => {
    expect(backRank(0)).toBe('BBQNNRKR');
    expect(backRank(518)).toBe('RNBQKBNR');
    expect(backRank(959)).toBe('RKRNNQBB');
  });

  it('rejects numbers outside 0-959', () => {
    for (const n of [-1, 960, 1.5, Number.NaN]) expect(() => backRank(n)).toThrow(RangeError);
  });
});

describe('startFen', () => {
  it('is the standard starting position for number 518', () => {
    expect(startFen(518)).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w HAha - 0 1');
  });

  it('is accepted by the rules engine with both castling rights for every position', () => {
    for (let n = 0; n < POSITION_COUNT; n++) {
      const position = Chess.fromSetup(parseFen(startFen(n)).unwrap()).unwrap();
      expect(position.castles.castlingRights.size(), `position ${n}`).toBe(4);
      expect(perft(position, 1), `position ${n}`).toBeGreaterThanOrEqual(18);
    }
  });

  it('matches the known move counts from the standard position', () => {
    const position = Chess.fromSetup(parseFen(startFen(518)).unwrap()).unwrap();
    expect([1, 2, 3, 4].map((depth) => perft(position, depth))).toEqual([20, 400, 8902, 197281]);
  });
});

describe('randomPositionNumber', () => {
  it('stays in range and never repeats the excluded number', () => {
    for (let i = 0; i < 5000; i++) {
      const n = randomPositionNumber(7);
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(POSITION_COUNT);
      expect(n).not.toBe(7);
    }
  });

  it('can reach every position, with or without an exclusion', () => {
    const picks = Array.from({ length: 959 }, (_, i) => randomPositionNumber(500, () => i));
    expect(new Set(picks).size).toBe(959);
    expect(picks).not.toContain(500);
    expect(randomPositionNumber(undefined, () => 959)).toBe(959);
  });

  it('draws evenly enough from the generator', () => {
    const counts = new Array<number>(6).fill(0);
    for (let i = 0; i < 60000; i++) counts[randomInt(6)]!++;
    for (const count of counts) expect(Math.abs(count - 10000)).toBeLessThan(600);
  });
});
