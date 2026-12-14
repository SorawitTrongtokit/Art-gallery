import type { APIRoute } from 'astro';
import { z } from 'zod';
import { publicClient } from '../lib/server/supabase';

const input = z.object({
  key: z.string().regex(/^[A-Z0-9][A-Z0-9-]{0,39}$/),
  action: z.enum(['read', 'like', 'unlike', 'comment']),
  body: z.string().trim().min(1).max(500).optional(),
});

export const POST: APIRoute = async ({ request, cookies, url }) => {
  const reply = (status: number, data: unknown = null) =>
    Response.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } });
  if (request.headers.get('origin') !== url.origin ||
      request.headers.get('content-type') !== 'application/json') return reply(403);
  const parsed = input.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return reply(400);
  const { key, action, body } = parsed.data;
  if (action === 'comment' && !body) return reply(400);

  const saved = z.uuidv4().safeParse(cookies.get('gallery-visitor')?.value);
  const token = saved.success ? saved.data : crypto.randomUUID();
  if (!saved.success) cookies.set('gallery-visitor', token, {
    path: '/feedback', httpOnly: true, sameSite: 'strict',
    secure: url.protocol === 'https:', maxAge: 31536000,
  });
  try {
    const { data, error } = await publicClient().rpc('artwork_feedback', {
      p_key: key, p_token: token, p_action: action, p_body: body ?? null,
    });
    if (error) return reply(503);
    if (!data) return reply(404);
    return data.limited ? reply(429) : reply(200, data);
  } catch {
    return reply(503);
  }
};
