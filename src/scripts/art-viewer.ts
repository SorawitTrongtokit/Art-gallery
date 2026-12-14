import { shareLink } from './visitor';

export function artViewer(dialog: HTMLDialogElement, image: HTMLImageElement, step: (delta:number) => void) {
  const viewer = document.querySelector<HTMLDialogElement>('#full-art')!;
  const canvas = viewer.querySelector<HTMLElement>('.art-canvas')!;
  const full = viewer.querySelector('img')!;
  const zoomButton = viewer.querySelector<HTMLButtonElement>('[data-zoom]')!;
  const current = () => viewer.open ? full : image;
  const motion = matchMedia('(prefers-reduced-motion:no-preference)');
  const reset = () => {
    canvas.classList.remove('zoomed');
    zoomButton.textContent = 'ขยาย +';
    canvas.scrollTo(0, 0);
  };
  function magnify(x?:number, y?:number) {
    if (canvas.classList.contains('zoomed')) return reset();
    const rect = full.getBoundingClientRect();
    const fractionX = x == null ? .5 : (x - rect.left) / rect.width;
    const fractionY = y == null ? .5 : (y - rect.top) / rect.height;
    canvas.classList.add('zoomed');
    zoomButton.textContent = 'ย่อ −';
    canvas.scrollTo(full.clientWidth * fractionX - canvas.clientWidth / 2, full.clientHeight * fractionY - canvas.clientHeight / 2);
  }
  function expand() {
    full.src = image.src;
    full.alt = image.alt;
    viewer.showModal();
    reset();
  }
  zoomButton.onclick = () => magnify();
  dialog.querySelector<HTMLButtonElement>('[data-full]')!.onclick = expand;
  viewer.querySelector<HTMLButtonElement>('[data-exit]')!.onclick = () => viewer.close();
  viewer.onkeydown = e => {
    if (canvas.classList.contains('zoomed') || e.altKey) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };
  let lastTap = 0;
  for (const surface of [image, canvas]) {
    let start: {x:number;y:number} | undefined;
    surface.addEventListener('pointerdown', e => {
      start = e.isPrimary ? { x:e.clientX, y:e.clientY } : undefined;
    });
    surface.addEventListener('pointercancel', () => { start = undefined; lastTap = 0; });
    surface.addEventListener('pointerup', e => {
      if (!start || e.button !== 0) return;
      const dx=e.clientX-start.x, dy=e.clientY-start.y;
      start=undefined;
      if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5 && !canvas.classList.contains('zoomed')) {
        lastTap=0;
        step(dx<0 ? 1 : -1);
      } else if (Math.hypot(dx,dy)<12) {
        const now=performance.now();
        if (lastTap && now-lastTap<350) {
          lastTap=0;
          if (!viewer.open) { expand(); magnify(); }
          else magnify(e.clientX,e.clientY);
        } else lastTap=now;
      }
    });
  }
  viewer.onclose = reset;
  let shareUrl = '';
  dialog.querySelector<HTMLButtonElement>('[data-share-art]')?.addEventListener('click', () => shareLink(image.alt, shareUrl));
  const preload = new Image();
  preload.fetchPriority = 'low';
  return (card:HTMLButtonElement, next:HTMLButtonElement, entering:boolean) => {
    lastTap=0;
    const url = new URL(location.href);
    url.searchParams.set('work',card.dataset.artwork!);
    shareUrl=url.href;
    reset();
    if (viewer.open) {
      full.src=image.src;
      full.alt=image.alt;
    }
    if (next !== card && next.dataset.image && !(navigator as Navigator & {connection?:{saveData:boolean}}).connection?.saveData) {
      preload.src = next.dataset.image;
    }
    if (!motion.matches) return;
    const thumb=card.querySelector('img');
    if (entering && thumb && thumb.complete) {
      const from=thumb.getBoundingClientRect();
      const to=image.parentElement!.getBoundingClientRect();
      if (from.bottom<0 || from.top>innerHeight) return;
      const copy=thumb.cloneNode() as HTMLImageElement;
      copy.alt='';
      Object.assign(copy.style,{position:'fixed',left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px',objectFit:'contain',pointerEvents:'none',zIndex:20});
      dialog.append(copy);
      const dx=to.left+to.width/2-from.left-from.width/2;
      const dy=to.top+to.height/2-from.top-from.height/2;
      const scale=Math.min(to.width/from.width,to.height/from.height);
      copy.animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')',opacity:0}],
        {duration:380,easing:'cubic-bezier(.2,.7,.25,1)'}).onfinish=()=>copy.remove();
    } else current().animate([{opacity:.3,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:240});
  };
}
