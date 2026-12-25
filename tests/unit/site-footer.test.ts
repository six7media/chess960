import { expect, test } from 'vitest';
import footer from '../../footer.json' with { type: 'json' };
import { siteFooter, updatedOn } from '../../tools/site-footer.ts';

const day = new Date('2027-01-01T03:00:00Z'); // still December 31 in Chicago

test('the footer carries the standard lines, with the date in Chicago', () => {
  const html = siteFooter(footer, day, '../').replaceAll('<span class="dot">·</span>', '·');
  expect(html).toContain('© 2026 <a href="https://six7media.net/">six7 Media LLC</a> · December 31, 2026');
  expect(html).toContain('<a href="https://github.com/six7media/chess960">Free &amp; open-source GPLv3 project</a>');
  expect(html).toContain('<a href="mailto:contact@six7media.net">contact@six7media.net</a> · <a href="../privacy/">Privacy</a>');
});

test('a private repository is never linked', () => {
  const [main] = footer.repositories;
  const html = siteFooter({ ...footer, repositories: [{ ...main!, public: false }, { name: 'wiki', url: 'https://example.com/wiki', public: false }] }, day);
  expect(html).toContain('<p>Free &amp; open-source GPLv3 project</p>');
  expect(html).not.toContain('wiki');
});

test('the date is a real one', () => {
  expect(updatedOn(['footer.json']).getTime()).toBeGreaterThan(Date.parse('2026-01-01'));
});
