import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// Static-first build: every page is pre-rendered HTML; only the interactive clinic app hydrates (Preact, ~4 KB runtime).
export default defineConfig({
  site: 'https://kinetik-med-demo.vercel.app',
  integrations: [preact()],
  // Inline the (small) stylesheet so first paint never waits on a CSS request — helps LCP on 4G.
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
