import { site } from '../data/site.js';
export const GET = () => new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', site.url)}\n`);
