import type { APIRoute } from 'astro';
import { projects } from '../content/projects';
import { local, study } from '../content/site';

export const GET: APIRoute = ({ site }) => {
  const links = [local(), ...projects.map((p) => study(p.slug))];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      links.map((path) => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
