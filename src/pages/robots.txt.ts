import type { APIRoute } from 'astro';
import { local } from '../content/site';
export const GET: APIRoute = ({ site }) =>
  new Response('User-agent: *\nAllow: /\nSitemap: ' + new URL(local('sitemap.xml'), site).href + '\n');
