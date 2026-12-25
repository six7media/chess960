import { test, expect } from '@playwright/test';
import routes from './routes.json' with { type: 'json' };

// Visual regression for material UI changes (B41). Update baselines on purpose, after the owner's look:
//   npx playwright test tests/visual.spec.ts --update-snapshots
for (const route of routes) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`visual ${route} ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(route);
      await expect(page).toHaveScreenshot(`${route.replace(/\W+/g, '_') || 'home'}-${colorScheme}.png`, {
        fullPage: true, animations: 'disabled', maxDiffPixelRatio: 0.002,
        mask: [page.locator('[data-site-footer] p').first()], // holds the date of the last change
      });
    });
  }
}
