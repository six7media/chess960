// The standard site footer, rendered from footer.json so the wording is never retyped in a page.
// Check a deployed site with: python3 scripts/site_footer.py check --url <address>
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

export interface FooterData {
  company: { name: string; url: string };
  license: string;
  contact: string;
  privacy: string;
  repositories: { name: string; url: string; public: boolean }[];
}

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const DOT = ' <span class="dot">·</span> ';
const link = (url: string, text: string) => `<a href="${escape(url)}">${escape(text)}</a>`;

/** The day the site last changed: the last commit's, or the files' own date where there is no Git
 * (the demo host builds from an archive, whose files carry the commit's date). */
export function updatedOn(files: string[]): Date {
  try {
    const seconds = execFileSync('git', ['log', '-1', '--format=%ct'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    if (Number(seconds) > 0) return new Date(Number(seconds) * 1000);
  } catch { /* no Git here */ }
  return new Date(Math.max(...files.map((file) => statSync(file).mtimeMs)));
}

/** The footer's HTML. `root` leads from the page to the site's own root, such as './' or '../'. */
export function siteFooter(data: FooterData, day: Date, root = './'): string {
  const date = day.toLocaleDateString('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: 'long', day: 'numeric' });
  const [main, ...others] = data.repositories;
  const source = [
    main?.public ? link(main.url, data.license) : escape(data.license),
    ...others.filter((repo) => repo.public).map((repo) => link(repo.url, repo.name)),
  ];
  return [
    '<div class="site-footer-standard" data-site-footer>',
    `  <p>© ${date.slice(-4)} ${link(data.company.url, data.company.name)}${DOT}${date}</p>`,
    `  <p>${source.join(', ')}</p>`,
    `  <p>${link(`mailto:${data.contact}`, data.contact)}${DOT}${link(root + data.privacy, 'Privacy')}</p>`,
    '</div>',
  ].join('\n');
}
