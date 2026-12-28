import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig, fontProviders } from 'astro/config';
import { site } from './site.config';
import { captionsAndTables } from './src/lib/markdown';

const fonts = '@fontsource-variable';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: [`${fonts}/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2`], weight: '400 900', style: 'normal' },
          { src: [`${fonts}/schibsted-grotesk/files/schibsted-grotesk-latin-wght-italic.woff2`], weight: '400 900', style: 'italic' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Spline Sans Mono',
      cssVariable: '--font-mono',
      fallbacks: ['monospace'],
      options: {
        variants: [
          { src: [`${fonts}/spline-sans-mono/files/spline-sans-mono-latin-wght-normal.woff2`], weight: '300 700', style: 'normal' },
        ],
      },
    },
  ],
  markdown: {
    // Smart punctuation is off so that "--" never turns into a dash nobody typed.
    processor: satteri({ features: { smartPunctuation: false }, hastPlugins: [captionsAndTables] }),
    shikiConfig: { theme: 'github-light-high-contrast' },
  },
});
