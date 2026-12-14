import { defineMiddleware } from 'astro:middleware';
import { availableBeforeOpening } from './lib/access';
import { publicHome } from './lib/server/catalog';
import { exhibitionOpen } from './lib/server/opening';
import { readAdmin } from './lib/server/auth';

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};

export const onRequest = defineMiddleware(async (context, next) => {
  const path = context.url.pathname.replace(/\/$/, '');
  // The ceremony route checks its own one-time credential even while locked.
  if (path === '/ceremony') {
    const response = await next();
    for (const [name, value] of Object.entries(privateHeaders)) response.headers.set(name, value);
    response.headers.set('Content-Security-Policy', "frame-ancestors 'none'");
    return response;
  }
  const adminPath = path === '/admin' || path.startsWith('/admin/');
  if (!adminPath) {
    if (availableBeforeOpening(context.url.pathname) || path === '/opening-status' || path === '/waiting') return next();
    const open = await exhibitionOpen();
    if (open) return next();
    if (path.startsWith('/media/')) {
      const home = await publicHome().catch(() => null);
      if (home?.slides.some(({ imageId }) => imageId && path === '/media/' + imageId + '/display')) return next();
    }
    const status = open === null ? 503 : 423;
    if (!['GET', 'HEAD'].includes(context.request.method) || path.startsWith('/media/') || path === '/feedback') {
      return Response.json({ open }, { status, headers: privateHeaders });
    }
    // Keep the requested address so a refresh after opening restores deep links.
    return next('/waiting');
  }

  if (path !== '/admin/login') {
    try {
      context.locals.admin = await readAdmin(context.cookies, context.request, context.url.protocol === 'https:');
    } catch {
      return new Response('ระบบจัดการยังไม่พร้อม กรุณาลองใหม่ในภายหลัง', { status: 503, headers: privateHeaders });
    }
    if (!context.locals.admin) {
      if (path.startsWith('/admin/api/') || path.startsWith('/admin/image/')) {
        return Response.json({ message: 'กรุณาเข้าสู่ระบบด้วยบัญชีแอดมิน' }, { status: 401, headers: privateHeaders });
      }
      return new Response(null, { status: 303, headers: { ...privateHeaders, Location: '/admin/login' } });
    }
  }

  const response = await next();
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(privateHeaders)) headers.set(name, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
});
