// The one settings file. Values come from Railway variables, or from a local
// .env file, so no personal details are stored in this public repository.
// See .env.example for the names. The fallbacks here are deliberately fake.
import { existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile('.env');

const env = (name: string) => process.env[name]?.trim() || undefined;
const railwayDomain = env('RAILWAY_PUBLIC_DOMAIN');

export const site = {
  name: 'Source to Answer',
  author: 'Sebastian',
  description:
    'Articles and small, open experiments about getting enterprise data ready for AI. Every answer should show where it came from.',

  /** Shown on the homepage. */
  email: env('CONTACT_EMAIL') ?? 'hello@example.com',
  linkedin: env('LINKEDIN_URL') ?? 'https://www.linkedin.com/in/example',

  /** Full address of the site, used in the feed, sitemap and share images. */
  url: env('SITE_URL') ?? (railwayDomain ? `https://${railwayDomain}` : 'http://localhost:4321'),

  /** Launch switch. Off: search engines are told not to index, and there is no sitemap. */
  launched: env('LAUNCHED') === 'true',
};

if (site.launched) {
  const missing = [
    !env('CONTACT_EMAIL') && 'CONTACT_EMAIL',
    !env('LINKEDIN_URL') && 'LINKEDIN_URL',
    !env('SITE_URL') && !railwayDomain && 'SITE_URL',
  ].filter(Boolean);
  if (missing.length) throw new Error(`LAUNCHED is true, but these are not set: ${missing.join(', ')}`);
}
