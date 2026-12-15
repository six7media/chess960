// The board: 64 buttons, drawn from a model. It knows nothing about rules; it reports which square was chosen.
import type { Piece, Square } from 'chessops/types';
import { makeSquare, squareFile, squareRank } from 'chessops/util';
import type { Target } from './game';

export interface BoardModel {
  pieceAt(square: Square): Piece | undefined;
  flipped: boolean;
  interactive: boolean;
  selected?: Square;
  targets: ReadonlyMap<Square, Target>;
  lastMove?: { from: Square; to: Square };
  checked?: Square;
}

export interface Board {
  render(model: BoardModel): void;
  focus(square: Square): void;
}

const LETTER: Record<Piece['role'], string> = { pawn: 'P', knight: 'N', bishop: 'B', rook: 'R', queen: 'Q', king: 'K' };

export function pieceImage(piece: Piece): string {
  return `${import.meta.env.BASE_URL}pieces/${piece.color === 'white' ? 'w' : 'b'}${LETTER[piece.role]}.svg`;
}

export function createBoard(root: HTMLElement, onChoose: (square: Square) => void): Board {
  const buttons: HTMLButtonElement[] = [];
  for (let square = 0; square < 64; square++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = (squareFile(square) + squareRank(square)) % 2 === 0 ? 'sq dark' : 'sq';
    button.dataset.square = String(square);
    button.tabIndex = -1;
    buttons.push(button);
  }
  let flipped: boolean | undefined;
  let tabStop = 12; // e2 until the player moves focus

  // Screen order: a8 to h1 from White's side, h1 to a8 from Black's.
  const order = (isFlipped: boolean) => Array.from({ length: 64 }, (_, i) => {
    const row = Math.floor(i / 8), column = i % 8;
    return isFlipped ? row * 8 + (7 - column) : (7 - row) * 8 + column;
  });

  const setTabStop = (square: Square) => {
    buttons[tabStop]!.tabIndex = -1;
    tabStop = square;
    buttons[tabStop]!.tabIndex = 0;
  };

  root.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button.sq');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const square = Number(button.dataset.square);
    setTabStop(square);
    onChoose(square);
  });

  root.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key];
    const current = (event.target as Element).closest<HTMLButtonElement>('button.sq');
    if (step === undefined || !current) return;
    event.preventDefault();
    const screen = order(flipped ?? false);
    const index = screen.indexOf(Number(current.dataset.square));
    const next = index + step;
    const leavesRow = Math.abs(step) === 1 && Math.floor(next / 8) !== Math.floor(index / 8);
    if (next < 0 || next > 63 || leavesRow) return;
    setTabStop(screen[next]!);
    buttons[tabStop]!.focus();
  });

  return {
    focus(square) { setTabStop(square); buttons[square]!.focus(); },

    render(model) {
      if (model.flipped !== flipped) {
        flipped = model.flipped;
        root.replaceChildren(...order(flipped).map((square) => buttons[square]!));
      }
      const bottomRank = flipped ? 7 : 0, leftFile = flipped ? 7 : 0;
      buttons.forEach((button, square) => {
        const piece = model.pieceAt(square);
        const target = model.targets.get(square);
        const name = makeSquare(square);
        button.classList.toggle('selected', model.selected === square);
        button.classList.toggle('target', !!target);
        button.classList.toggle('capture', !!target?.capture);
        button.classList.toggle('castle', !!target?.castle);
        button.classList.toggle('last', model.lastMove?.from === square || model.lastMove?.to === square);
        button.classList.toggle('check', model.checked === square);
        button.setAttribute('aria-disabled', String(!model.interactive));
        if (model.selected === square) button.setAttribute('aria-pressed', 'true');
        else button.removeAttribute('aria-pressed');

        const label = [name, piece ? `${piece.color} ${piece.role}` : 'empty'];
        if (model.checked === square) label.push('in check');
        if (target) label.push(target.castle ? 'castle here' : target.capture ? 'capture here' : 'move here');
        button.setAttribute('aria-label', label.join(', '));

        const parts: Node[] = [];
        if (squareRank(square) === bottomRank) parts.push(coord('file', name[0]!));
        if (squareFile(square) === leftFile) parts.push(coord('rank', name[1]!));
        if (piece) {
          const image = document.createElement('img');
          image.src = pieceImage(piece);
          image.alt = '';
          image.draggable = false;
          parts.push(image);
        }
        const mark = document.createElement('span');
        mark.className = 'mark';
        parts.push(mark);
        button.replaceChildren(...parts);
      });
      buttons[tabStop]!.tabIndex = 0;
    },
  };
}

function coord(kind: 'file' | 'rank', text: string): HTMLElement {
  const span = document.createElement('span');
  span.className = `coord ${kind}`;
  span.setAttribute('aria-hidden', 'true');
  span.textContent = text;
  return span;
}
