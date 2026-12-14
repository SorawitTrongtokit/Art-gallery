export function availableBeforeOpening(pathname: string) {
  return ['/', '/index.html', '/personality'].includes(pathname.replace(/\/$/, '') || '/');
}
