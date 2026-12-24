import { defineConfig } from 'astro/config';

// A single public URL provides both the origin and the optional Pages subdirectory.
const url = new URL(process.env.SITE_URL || 'https://suraj.sentriface.in/');
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  vite: { build: { sourcemap: false } },
});
