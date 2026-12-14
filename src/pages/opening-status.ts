import type { APIRoute } from 'astro';
import { exhibitionOpen } from '../lib/server/opening';

export const GET: APIRoute = async () => {
  const open = await exhibitionOpen();
  return Response.json({ open }, {
    status: open === null ? 503 : 200,
    headers: { 'Cache-Control': 'private, no-store' },
  });
};
