import { test, expect, type Page } from '@playwright/test';

const square = (page: Page, name: string) => page.getByRole('button', { name: new RegExp(`^${name},`) });

async function start(page: Page, position = 518) {
  await page.goto(`./?position=${position}`);
  await page.getByRole('button', { name: 'Start game' }).click();
}

async function play(page: Page, ...moves: string[]) {
  for (const move of moves) {
    await square(page, move.slice(0, 2)).click();
    await square(page, move.slice(2, 4)).click();
  }
}

test('shuffle deals a different legal position each time, until the game starts', async ({ page }) => {
  await page.goto('./');
  let previous = '';
  for (let i = 0; i < 12; i++) {
    const number = Number(await page.locator('#position-number').textContent());
    const rank = (await page.locator('#position-rank').textContent())!;
    expect(number).toBeGreaterThanOrEqual(0);
    expect(number).toBeLessThan(960);
    expect([...rank].sort().join('')).toBe('BBKNNQRR');
    expect(rank).not.toBe(previous);
    // The board shows the same arrangement for both sides.
    for (const [file, letter] of [...rank].entries()) {
      const role = { R: 'rook', N: 'knight', B: 'bishop', Q: 'queen', K: 'king' }[letter]!;
      await expect(square(page, `${'abcdefgh'[file]}1`)).toHaveAccessibleName(new RegExp(`white ${role}`));
      await expect(square(page, `${'abcdefgh'[file]}8`)).toHaveAccessibleName(new RegExp(`black ${role}`));
    }
    previous = rank;
    await page.getByRole('button', { name: 'Shuffle' }).click();
  }
  // Before the start, the board does not accept moves.
  await page.locator('button.sq[data-square="12"]').click({ force: true });
  await expect(page.locator('.sq.selected')).toHaveCount(0);

  await page.getByRole('button', { name: 'Start game' }).click();
  await expect(page.getByRole('button', { name: 'Shuffle' })).toBeHidden();
  await expect(page.locator('#status')).toHaveText('White to move.');
});

test('a game can be played to checkmate', async ({ page }) => {
  await start(page);
  await square(page, 'f2').click();
  await expect(square(page, 'f3')).toHaveAccessibleName('f3, empty, move here');
  await square(page, 'f3').click();
  await expect(page.locator('#status')).toHaveText('Black to move.');
  await play(page, 'e7e5', 'g2g4', 'd8h4');
  await expect(page.locator('#status')).toHaveText('Checkmate. Black wins.');
  await expect(page.locator('#moves li')).toHaveText(['f3e5', 'g4Qh4#']);
  await expect(square(page, 'e1')).toHaveAccessibleName('e1, white king, in check');
  // The game is over: nothing can be selected.
  await square(page, 'e2').click();
  await expect(page.locator('.sq.selected')).toHaveCount(0);
});

test('castling, undo and the board flip work', async ({ page }) => {
  await start(page);
  await play(page, 'e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5');
  await square(page, 'e1').click();
  await expect(square(page, 'h1')).toHaveAccessibleName('h1, white rook, castle here');
  await square(page, 'h1').click();
  await expect(page.locator('#moves li').last()).toHaveText('O-O');
  await expect(square(page, 'g1')).toHaveAccessibleName(/white king/);
  await expect(square(page, 'f1')).toHaveAccessibleName(/white rook/);

  await page.getByRole('button', { name: 'Undo move' }).click();
  await expect(square(page, 'e1')).toHaveAccessibleName(/white king/);
  await expect(page.locator('#status')).toHaveText('White to move.');

  await expect(page.locator('button.sq').first()).toHaveAccessibleName(/^a8,/);
  await page.getByRole('button', { name: 'Flip board' }).click();
  await expect(page.locator('button.sq').first()).toHaveAccessibleName(/^h1,/);
  await expect(page.getByRole('button', { name: 'Flip board' })).toHaveAttribute('aria-pressed', 'true');
});

test('Chess960 castling: the king moves onto its rook', async ({ page }) => {
  // Position 613 is RNBBQKRN: king f1, rook g1, so White can castle at once.
  await start(page, 613);
  await expect(page.locator('#play-number')).toHaveText('613');
  await square(page, 'f1').click();
  await square(page, 'g1').click();
  await expect(page.locator('#moves li')).toHaveText(['O-O']);
  await expect(square(page, 'g1')).toHaveAccessibleName(/white king/);
  await expect(square(page, 'f1')).toHaveAccessibleName(/white rook/);
});

test('a pawn promotes to the chosen piece', async ({ page }) => {
  await start(page);
  await play(page, 'a2a4', 'b7b5', 'a4b5', 'a7a6', 'b5a6', 'c8b7', 'a6b7', 'b8c6');
  await square(page, 'b7').click();
  await square(page, 'a8').click();
  const dialog = page.getByRole('dialog', { name: 'Promote the pawn to' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(square(page, 'b7')).toHaveAccessibleName(/white pawn/);

  await square(page, 'b7').click();
  await square(page, 'a8').click();
  await dialog.getByRole('button', { name: 'Knight' }).click();
  await expect(square(page, 'a8')).toHaveAccessibleName(/white knight/);
  await expect(page.locator('#moves li').last()).toHaveText('bxa8=N');
});

test('the board works from the keyboard', async ({ page }) => {
  await start(page);
  await expect(square(page, 'e2')).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowUp');
  await expect(square(page, 'e4')).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.locator('#moves li')).toHaveText(['e4']);
  await page.keyboard.press('ArrowLeft');
  await expect(square(page, 'd4')).toBeFocused();
});

test('a new game asks first, then returns to the shuffle', async ({ page }) => {
  await start(page);
  await play(page, 'e2e4');
  await page.getByRole('button', { name: 'New game' }).click();
  const dialog = page.getByRole('dialog', { name: 'Start a new game?' });
  await expect(dialog).toContainText('This game, 1 move in, will be cleared.');
  await dialog.getByRole('button', { name: 'Keep playing' }).click();
  await expect(page.locator('#moves li')).toHaveText(['e4']);

  await page.getByRole('button', { name: 'New game' }).click();
  await dialog.getByRole('button', { name: 'New game' }).click();
  await expect(page.getByRole('button', { name: 'Shuffle' })).toBeFocused();
  await expect(page.locator('#position-number')).not.toHaveText('518');
});

test('the page never scrolls sideways', async ({ page }) => {
  await start(page);
  await play(page, 'e2e4', 'e7e5');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
