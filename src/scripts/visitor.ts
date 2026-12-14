let toastTimer: number;
export function notify(message: string) {
  const parent = document.querySelector('dialog[open]') ?? document.body;
  const toast = document.getElementById('visitor-toast') ?? document.createElement('div');
  toast.id = 'visitor-toast';
  toast.setAttribute('role', 'status');
  parent.append(toast);
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.remove(), 2600);
}

export async function shareLink(title: string, url: string) {
  if (navigator.share) {
    try { await navigator.share({ title, url }); return; }
    catch (error) { if (error instanceof Error && error.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    notify('คัดลอกลิงก์แล้ว');
  } catch { window.prompt('คัดลอกลิงก์นี้', url); }
}

export function setupVisitorTools() {
  document.querySelector('[data-share-site]')?.addEventListener('click', () =>
    shareLink('Inner Child', location.origin + '/'));
  const top = document.querySelector<HTMLButtonElement>('[data-to-top]');
  if (top) {
    const update = () => top.hidden = scrollY < innerHeight * .85;
    update();
    addEventListener('scroll', update, { passive: true });
    top.onclick = () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  // Keep the rendered grid position when navigating back from an uncached page.
  if (location.pathname.startsWith('/gallery/') || location.pathname === '/classes') {
    const key = 'gallery-scroll:' + location.pathname + location.search;
    addEventListener('pagehide', () => {
      try { sessionStorage.setItem(key, String(scrollY)); } catch {}
    });
    if ((performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type === 'back_forward') {
      try {
        const y = Number(sessionStorage.getItem(key));
        if (y > 0) requestAnimationFrame(() => window.scrollTo(0, y));
      } catch {}
    }
  }
}
