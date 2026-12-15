// Page wiring: the setup screen (shuffle, start) and the game screen (moves, status, undo, new game).
import { createBoard, pieceImage } from './board';
import { Game, PROMOTION_ROLES, type Role, type Square, type Target } from './game';
import { POSITION_COUNT, backRank, randomPositionNumber } from './positions';

declare const __APP_VERSION__: string;

function element<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Missing #${id}`);
  return found as T;
}

const ui = {
  board: element('board'),
  setup: element('setup'),
  play: element('play'),
  positionNumber: element('position-number'),
  positionRank: element('position-rank'),
  positionLive: element('position-live'),
  playNumber: element('play-number'),
  shuffle: element<HTMLButtonElement>('shuffle'),
  start: element<HTMLButtonElement>('start'),
  status: element('status'),
  undo: element<HTMLButtonElement>('undo'),
  flip: element<HTMLButtonElement>('flip'),
  claim: element<HTMLButtonElement>('claim'),
  newGame: element<HTMLButtonElement>('new-game'),
  moves: element<HTMLOListElement>('moves'),
  noMoves: element('no-moves'),
  promotionDialog: element<HTMLDialogElement>('promotion-dialog'),
  promotionChoices: element('promotion-choices'),
  newGameDialog: element<HTMLDialogElement>('new-game-dialog'),
  newGameDetail: element('new-game-detail'),
};

// `?position=518` fixes the first position; otherwise it is random.
function requestedPosition(): number | undefined {
  const value = new URLSearchParams(location.search).get('position');
  const n = value === null || value === '' ? Number.NaN : Number(value);
  return Number.isInteger(n) && n >= 0 && n < POSITION_COUNT ? n : undefined;
}

let game = new Game(requestedPosition() ?? randomPositionNumber());
let started = false;
let flipped = false;
let selected: Square | undefined;

const board = createBoard(ui.board, chooseSquare);

function targets(): Map<Square, Target> {
  return selected === undefined ? new Map() : game.targetsFrom(selected);
}

function statusText(): string {
  const status = game.status();
  const name = (color: 'white' | 'black') => (color === 'white' ? 'White' : 'Black');
  switch (status.kind) {
    case 'checkmate': return `Checkmate. ${name(status.winner)} wins.`;
    case 'draw': return `Draw by ${status.reason}.`;
    case 'playing': return status.check ? `${name(status.turn)} to move. Check!` : `${name(status.turn)} to move.`;
  }
}

function render() {
  board.render({
    pieceAt: (square) => game.pieceAt(square),
    flipped,
    interactive: started,
    selected,
    targets: targets(),
    lastMove: game.lastMove,
    checked: game.checkedKing(),
  });

  const rank = backRank(game.positionNumber);
  ui.setup.hidden = started;
  ui.play.hidden = !started;
  ui.positionNumber.textContent = String(game.positionNumber);
  ui.positionRank.textContent = rank;
  ui.playNumber.textContent = String(game.positionNumber);

  ui.status.textContent = statusText();
  ui.undo.disabled = !game.canUndo;
  ui.flip.setAttribute('aria-pressed', String(flipped));
  const claimable = game.claimableDraw();
  ui.claim.hidden = !claimable;
  if (claimable) ui.claim.textContent = `Claim draw (${claimable})`;

  const moves = game.moves;
  ui.noMoves.hidden = moves.length > 0;
  ui.moves.hidden = moves.length === 0;
  const rows: HTMLLIElement[] = [];
  for (let i = 0; i < moves.length; i += 2) {
    const row = document.createElement('li');
    for (const san of moves.slice(i, i + 2)) {
      const cell = document.createElement('span');
      cell.textContent = san;
      row.append(cell);
    }
    rows.push(row);
  }
  ui.moves.replaceChildren(...rows);
  ui.moves.scrollTop = ui.moves.scrollHeight;
}

function chooseSquare(square: Square) {
  const target = targets().get(square);
  if (selected !== undefined && target) {
    const from = selected;
    if (game.needsPromotion(from, target.to)) {
      askPromotion(from, square);
      return;
    }
    game.play(from, square);
    selected = undefined;
  } else if (selected !== square && game.pieceAt(square)?.color === game.turn && game.targetsFrom(square).size > 0) {
    selected = square;
  } else {
    selected = undefined;
  }
  render();
}

function askPromotion(from: Square, to: Square) {
  const color = game.turn;
  ui.promotionChoices.replaceChildren(...PROMOTION_ROLES.map((role) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.close = role;
    const image = document.createElement('img');
    image.src = pieceImage({ role, color });
    image.alt = '';
    button.append(image, role[0]!.toUpperCase() + role.slice(1));
    return button;
  }));
  ui.promotionDialog.returnValue = '';
  ui.promotionDialog.addEventListener('close', () => {
    const role = ui.promotionDialog.returnValue as Role | '';
    if (role) game.play(from, to, role);
    selected = undefined;
    render();
    board.focus(role ? to : from);
  }, { once: true });
  ui.promotionDialog.showModal();
}

function shuffle() {
  game = new Game(randomPositionNumber(game.positionNumber));
  ui.positionLive.textContent = `Position ${game.positionNumber}: ${[...backRank(game.positionNumber)].join(' ')}`;
  render();
}

function newGame() {
  started = false;
  selected = undefined;
  flipped = false;
  game = new Game(randomPositionNumber(game.positionNumber));
  render();
  ui.shuffle.focus();
}

// Dialog buttons close their dialog with the value in data-close ("" means cancel).
for (const dialog of [ui.promotionDialog, ui.newGameDialog]) {
  dialog.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[data-close]');
    if (button) dialog.close(button.dataset.close);
  });
  dialog.addEventListener('cancel', () => { dialog.returnValue = ''; });
}

ui.shuffle.addEventListener('click', shuffle);
ui.start.addEventListener('click', () => {
  started = true;
  render();
  board.focus(12);
});
ui.undo.addEventListener('click', () => {
  game.undo();
  selected = undefined;
  render();
});
ui.flip.addEventListener('click', () => {
  flipped = !flipped;
  render();
});
ui.claim.addEventListener('click', () => {
  game.claimDraw();
  selected = undefined;
  render();
});
ui.newGame.addEventListener('click', () => {
  const count = game.moves.length;
  if (count === 0 || game.status().kind !== 'playing') { newGame(); return; }
  ui.newGameDetail.textContent = `This game, ${count} ${count === 1 ? 'move' : 'moves'} in, will be cleared. It cannot be brought back.`;
  ui.newGameDialog.returnValue = '';
  ui.newGameDialog.showModal();
});
ui.newGameDialog.addEventListener('close', () => {
  if (ui.newGameDialog.returnValue === 'confirm') newGame();
});

element('version').textContent = __APP_VERSION__;
render();
