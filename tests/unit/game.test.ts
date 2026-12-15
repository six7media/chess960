import { describe, expect, it } from 'vitest';
import { parseSquare } from 'chessops/util';
import { Game, type Role } from '../../src/game';
import { POSITION_COUNT, backRank } from '../../src/positions';

const sq = (name: string) => parseSquare(name)!;
const numberOf = (rank: string) => Array.from({ length: POSITION_COUNT }, (_, n) => n).find((n) => backRank(n) === rank)!;

/** Plays moves written as "e2e4" or "b7a8=queen"; every one must be accepted. */
function play(game: Game, ...moves: string[]) {
  for (const move of moves) {
    const [squares, promotion] = move.split('=');
    const ok = game.play(sq(squares!.slice(0, 2)), sq(squares!.slice(2, 4)), promotion as Role | undefined);
    expect(ok, `move ${move}`).toBe(true);
  }
}

describe('a standard game (position 518)', () => {
  it('starts with White to move and no moves played', () => {
    const game = new Game(518);
    expect(game.status()).toEqual({ kind: 'playing', turn: 'white', check: false });
    expect(game.moves).toEqual([]);
    expect(game.canUndo).toBe(false);
    expect([...game.targetsFrom(sq('e2')).keys()].sort()).toEqual([sq('e3'), sq('e4')]);
  });

  it('offers no moves for the side not to move, and refuses illegal moves', () => {
    const game = new Game(518);
    expect(game.targetsFrom(sq('e7')).size).toBe(0);
    expect(game.play(sq('e2'), sq('e5'))).toBe(false);
    expect(game.play(sq('e7'), sq('e5'))).toBe(false);
    expect(game.moves).toEqual([]);
  });

  it('ends in checkmate and then offers no moves', () => {
    const game = new Game(518);
    play(game, 'f2f3', 'e7e5', 'g2g4', 'd8h4');
    expect(game.status()).toEqual({ kind: 'checkmate', winner: 'black' });
    expect(game.moves).toEqual(['f3', 'e5', 'g4', 'Qh4#']);
    expect(game.targetsFrom(sq('e2')).size).toBe(0);
    expect(game.checkedKing()).toBe(sq('e1'));
  });

  it('reports check and the last move', () => {
    const game = new Game(518);
    play(game, 'e2e4', 'f7f6', 'd1h5');
    expect(game.status()).toEqual({ kind: 'playing', turn: 'black', check: true });
    expect(game.checkedKing()).toBe(sq('e8'));
    expect(game.lastMove).toEqual({ from: sq('d1'), to: sq('h5') });
  });

  it('castles by king onto rook or by the usual g-file square', () => {
    for (const target of ['h1', 'g1']) {
      const game = new Game(518);
      play(game, 'e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5');
      expect(game.targetsFrom(sq('e1')).get(sq(target))).toMatchObject({ castle: true, to: sq('h1') });
      play(game, `e1${target}`);
      expect(game.moves.at(-1)).toBe('O-O');
      expect(game.pieceAt(sq('g1'))).toMatchObject({ role: 'king', color: 'white' });
      expect(game.pieceAt(sq('f1'))).toMatchObject({ role: 'rook', color: 'white' });
      expect(game.pieceAt(sq('h1'))).toBeUndefined();
    }
  });

  it('marks en passant as a capture and removes the pawn', () => {
    const game = new Game(518);
    play(game, 'e2e4', 'a7a6', 'e4e5', 'd7d5');
    expect(game.targetsFrom(sq('e5')).get(sq('d6'))).toMatchObject({ capture: true, castle: false });
    play(game, 'e5d6');
    expect(game.pieceAt(sq('d5'))).toBeUndefined();
    expect(game.moves.at(-1)).toBe('exd6');
  });

  it('requires a promotion piece exactly when a pawn reaches the last rank', () => {
    const game = new Game(518);
    play(game, 'a2a4', 'b7b5', 'a4b5', 'a7a6', 'b5a6', 'c8b7', 'a6b7', 'b8c6');
    expect(game.needsPromotion(sq('b7'), sq('a8'))).toBe(true);
    expect(game.play(sq('b7'), sq('a8'))).toBe(false);
    expect(game.play(sq('b7'), sq('a8'), 'king')).toBe(false);
    expect(game.play(sq('h2'), sq('h3'), 'queen')).toBe(false);
    play(game, 'b7a8=knight');
    expect(game.moves.at(-1)).toBe('bxa8=N');
    expect(game.pieceAt(sq('a8'))).toMatchObject({ role: 'knight', color: 'white' });
  });

  it('takes moves back', () => {
    const game = new Game(518);
    play(game, 'e2e4', 'e7e5');
    expect(game.undo()).toBe(true);
    expect(game.moves).toEqual(['e4']);
    expect(game.turn).toBe('black');
    expect(game.pieceAt(sq('e7'))).toMatchObject({ role: 'pawn' });
    expect(game.undo()).toBe(true);
    expect(game.undo()).toBe(false);
    expect(game.lastMove).toBeUndefined();
  });

  it('lets a player claim a draw at threefold repetition and ends the game at fivefold', () => {
    const game = new Game(518);
    const shuffle = ['g1f3', 'g8f6', 'f3g1', 'f6g8'];
    play(game, ...shuffle);
    expect(game.claimableDraw()).toBeUndefined();
    expect(game.claimDraw()).toBe(false);
    play(game, ...shuffle);
    expect(game.claimableDraw()).toBe('threefold repetition');
    expect(game.claimDraw()).toBe(true);
    expect(game.status()).toEqual({ kind: 'draw', reason: 'threefold repetition' });
    expect(game.targetsFrom(sq('e2')).size).toBe(0);
    expect(game.undo()).toBe(true); // the claim, not a move
    expect(game.moves).toHaveLength(8);
    expect(game.status().kind).toBe('playing');
    play(game, ...shuffle, ...shuffle);
    expect(game.status()).toEqual({ kind: 'draw', reason: 'fivefold repetition' });
  });
});

describe('Chess960 castling', () => {
  it('castles on the first move when king and rook only swap places', () => {
    const game = new Game(numberOf('RNBBQKRN'));
    expect(game.targetsFrom(sq('f1')).get(sq('g1'))).toEqual({ to: sq('g1'), castle: true, capture: false });
    play(game, 'f1g1');
    expect(game.moves).toEqual(['O-O']);
    expect(game.pieceAt(sq('g1'))).toMatchObject({ role: 'king' });
    expect(game.pieceAt(sq('f1'))).toMatchObject({ role: 'rook' });
  });

  it('keeps a plain king step apart from castling when the squares are neighbours', () => {
    const game = new Game(numberOf('RBBQNKNR'));
    play(game, 'g1f3', 'g8f6');
    const targets = game.targetsFrom(sq('f1'));
    expect(targets.get(sq('g1'))).toEqual({ to: sq('g1'), castle: false, capture: false });
    expect(targets.get(sq('h1'))).toEqual({ to: sq('h1'), castle: true, capture: false });
    play(game, 'f1h1');
    expect(game.moves.at(-1)).toBe('O-O');
    expect(game.pieceAt(sq('g1'))).toMatchObject({ role: 'king' });
    expect(game.pieceAt(sq('f1'))).toMatchObject({ role: 'rook' });
  });

  it('castles long with the king far from the a-file', () => {
    const game = new Game(numberOf('RNNQBBKR'));
    play(game, 'b1c3', 'b8c6', 'c1b3', 'c8b6', 'd2d4', 'd7d5', 'd1d3', 'd8d6', 'e1d2', 'e8d7', 'e2e3', 'e7e6',
      'f1e2', 'f8e7', 'g1a1');
    expect(game.moves.at(-1)).toBe('O-O-O');
    expect(game.pieceAt(sq('c1'))).toMatchObject({ role: 'king', color: 'white' });
    expect(game.pieceAt(sq('d1'))).toMatchObject({ role: 'rook', color: 'white' });
    expect(game.pieceAt(sq('a1'))).toBeUndefined();
    // Black may use the c-file square instead of the rook.
    expect(game.targetsFrom(sq('g8')).get(sq('c8'))).toEqual({ to: sq('a8'), castle: true, capture: false });
    play(game, 'g8c8');
    expect(game.pieceAt(sq('c8'))).toMatchObject({ role: 'king', color: 'black' });
    expect(game.pieceAt(sq('d8'))).toMatchObject({ role: 'rook', color: 'black' });
  });

  it('loses the castling right once the rook has moved', () => {
    const game = new Game(numberOf('RNBBQKRN'));
    play(game, 'g2g3', 'g7g6', 'g1g2', 'g8g7', 'g2g1', 'g7g8');
    expect(game.targetsFrom(sq('f1')).get(sq('g1'))).toBeUndefined();
  });
});
