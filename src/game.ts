// Game state for one two-player Chess960 game. Rules come from chessops; this module adds the
// starting position, move history, undo and the draw rules that depend on history.
import { Chess } from 'chessops/chess';
import { makeFen, parseFen } from 'chessops/fen';
import { makeSanAndPlay } from 'chessops/san';
import type { Color, Piece, Role, Square } from 'chessops/types';
import { kingCastlesTo, squareFile, squareRank } from 'chessops/util';
import { startFen } from './positions';

export type { Color, Piece, Role, Square };

export type DrawReason = 'stalemate' | 'insufficient material' | 'fivefold repetition' | 'the 75-move rule'
  | 'threefold repetition' | 'the 50-move rule';
export type Status =
  | { kind: 'playing'; turn: Color; check: boolean }
  | { kind: 'checkmate'; winner: Color }
  | { kind: 'draw'; reason: DrawReason };

/** A square the player may choose as a destination, and the move it stands for. */
export interface Target { to: Square; castle: boolean; capture: boolean }

interface Snapshot { position: Chess; key: string; san?: string; from?: Square; to?: Square }

export const PROMOTION_ROLES: readonly Role[] = ['queen', 'rook', 'bishop', 'knight'];

export class Game {
  private readonly snapshots: Snapshot[];
  private claimed: DrawReason | undefined;

  constructor(readonly positionNumber: number) {
    const position = Chess.fromSetup(parseFen(startFen(positionNumber)).unwrap()).unwrap();
    this.snapshots = [{ position, key: repetitionKey(position) }];
  }

  private get current(): Snapshot { return this.snapshots[this.snapshots.length - 1]!; }
  private get position(): Chess { return this.current.position; }

  get turn(): Color { return this.position.turn; }
  get moves(): readonly string[] { return this.snapshots.slice(1).map((s) => s.san!); }
  get lastMove(): { from: Square; to: Square } | undefined {
    const { from, to } = this.current;
    return from === undefined || to === undefined ? undefined : { from, to };
  }

  pieceAt(square: Square): Piece | undefined { return this.position.board.get(square); }

  /** The king's square when the side to move is in check. */
  checkedKing(): Square | undefined {
    return this.position.isCheck() ? this.position.board.kingOf(this.turn) : undefined;
  }

  /**
   * Squares the piece on `from` may be moved to. Castling is chosen by moving the king onto its own
   * rook, as Chess960 needs; the usual c- or g-file square also works when it is two or more files away,
   * where it cannot be mistaken for a plain king step.
   */
  targetsFrom(from: Square): Map<Square, Target> {
    const targets = new Map<Square, Target>();
    if (this.status().kind !== 'playing') return targets;
    const piece = this.pieceAt(from);
    if (!piece || piece.color !== this.turn) return targets;
    for (const to of this.position.dests(from)) {
      const occupant = this.pieceAt(to);
      const castle = piece.role === 'king' && occupant?.color === piece.color;
      const enPassant = piece.role === 'pawn' && !occupant && squareFile(to) !== squareFile(from);
      targets.set(to, { to, castle, capture: enPassant || (!!occupant && !castle) });
    }
    for (const target of [...targets.values()]) {
      if (!target.castle) continue;
      const alias = kingCastlesTo(piece.color, target.to < from ? 'a' : 'h');
      if (!targets.has(alias) && Math.abs(squareFile(alias) - squareFile(from)) >= 2) {
        targets.set(alias, { to: target.to, castle: true, capture: false });
      }
    }
    return targets;
  }

  needsPromotion(from: Square, to: Square): boolean {
    const rank = squareRank(to);
    return this.pieceAt(from)?.role === 'pawn' && (rank === 0 || rank === 7);
  }

  /** Plays a move chosen from `targetsFrom`. Returns false, changing nothing, when it is not legal. */
  play(from: Square, target: Square, promotion?: Role): boolean {
    const to = this.targetsFrom(from).get(target)?.to;
    if (to === undefined) return false;
    const needsPromotion = this.needsPromotion(from, to);
    if (needsPromotion !== (promotion !== undefined)) return false;
    if (promotion && !PROMOTION_ROLES.includes(promotion)) return false;
    const position = this.position.clone();
    const san = makeSanAndPlay(position, { from, to, promotion });
    this.snapshots.push({ position, key: repetitionKey(position), san, from, to });
    return true;
  }

  /** Takes back the last move, or a claimed draw. */
  undo(): boolean {
    if (this.claimed) { this.claimed = undefined; return true; }
    if (this.snapshots.length < 2) return false;
    this.snapshots.pop();
    return true;
  }

  get canUndo(): boolean { return this.claimed !== undefined || this.snapshots.length > 1; }

  private repetitions(): number {
    const { key } = this.current;
    return this.snapshots.reduce((count, s) => count + (s.key === key ? 1 : 0), 0);
  }

  /** A draw the side to move may claim: the position has occurred three times, or 50 moves without progress. */
  claimableDraw(): DrawReason | undefined {
    if (this.status().kind !== 'playing') return undefined;
    if (this.repetitions() >= 3) return 'threefold repetition';
    if (this.position.halfmoves >= 100) return 'the 50-move rule';
    return undefined;
  }

  claimDraw(): boolean {
    const reason = this.claimableDraw();
    if (!reason) return false;
    this.claimed = reason;
    return true;
  }

  status(): Status {
    const position = this.position;
    if (position.isCheckmate()) return { kind: 'checkmate', winner: position.turn === 'white' ? 'black' : 'white' };
    if (position.isStalemate()) return { kind: 'draw', reason: 'stalemate' };
    if (position.isInsufficientMaterial()) return { kind: 'draw', reason: 'insufficient material' };
    if (this.repetitions() >= 5) return { kind: 'draw', reason: 'fivefold repetition' };
    if (position.halfmoves >= 150) return { kind: 'draw', reason: 'the 75-move rule' };
    if (this.claimed) return { kind: 'draw', reason: this.claimed };
    return { kind: 'playing', turn: position.turn, check: position.isCheck() };
  }
}

// Two positions repeat when the pieces, side to move, castling rights and en-passant chance all match.
function repetitionKey(position: Chess): string {
  return makeFen(position.toSetup()).split(' ').slice(0, 4).join(' ');
}
