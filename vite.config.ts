import { defineConfig, type Plugin } from 'vitest/config';
import packageJson from './package.json' with { type: 'json' };

// The built page allows only its own files. The dev server is left out because it injects inline styles.
const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'";
const contentSecurityPolicy: Plugin = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }],
};

export default defineConfig({
  base: './', // relative URLs, so the same build works at a domain root or under a subpath
  plugins: [contentSecurityPolicy],
  define: { __APP_VERSION__: JSON.stringify(packageJson.version) },
  build: { rollupOptions: { input: { main: 'index.html', notFound: '404.html' } } },
  test: { include: ['tests/unit/**/*.test.ts'] },
});
