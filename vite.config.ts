import { defineConfig, type Plugin } from 'vitest/config';
import footer from './footer.json' with { type: 'json' };
import packageJson from './package.json' with { type: 'json' };
import { siteFooter, updatedOn } from './tools/site-footer.ts';

// The built page allows only its own files. The dev server is left out because it injects inline styles.
const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'";
const contentSecurityPolicy: Plugin = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }],
};

// Fills `<!-- site-footer -->` in every page, so the footer is in the HTML the server sends.
let base = './';
const standardFooter: Plugin = {
  name: 'site-footer',
  configResolved: (config) => { base = config.base; },
  transformIndexHtml: {
    order: 'pre',
    handler: (html, { path }) => {
      const root = base.startsWith('/') ? base : '../'.repeat(path.split('/').length - 2) || './';
      return html.replace('<!-- site-footer -->', () => siteFooter(footer, updatedOn(['footer.json']), root));
    },
  },
};

export default defineConfig({
  base: './', // relative URLs, so the same build works at a domain root or under a subpath
  plugins: [contentSecurityPolicy, standardFooter],
  define: { __APP_VERSION__: JSON.stringify(packageJson.version) },
  build: { rollupOptions: { input: { main: 'index.html', notFound: '404.html', privacy: 'privacy/index.html' } } },
  test: { include: ['tests/unit/**/*.test.ts'] },
});
