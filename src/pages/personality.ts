import type { APIRoute } from 'astro';
import { categories } from '../lib/catalog';
import template from '../personality.html?raw';

// Serve the standalone worakeaw/personal page without the site's global styles.
const links = Object.fromEntries(categories.map(({ code, slug }) => [code, '/gallery/' + slug]));
const html = template.replace('__GALLERY_LINKS__', JSON.stringify(links));

export const GET: APIRoute = () => new Response(html, {
  headers: { 'Content-Type': 'text/html; charset=utf-8' },
});
