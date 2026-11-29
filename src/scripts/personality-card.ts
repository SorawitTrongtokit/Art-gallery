import type { RoomResult } from '../lib/personality';

const fontFamily = '"Plus Jakarta Sans", "Prompt", sans-serif';
const storyWidth = 540;
const storyHeight = 960;

function wrapText(context: CanvasRenderingContext2D, text: string, width: number): string[] {
  const parts = typeof Intl.Segmenter === 'function'
    ? [...new Intl.Segmenter('th', { granularity: 'word' }).segment(text)].map(({ segment }) => segment)
    : [...text];
  const lines: string[] = [];
  let line = '';

  for (const part of parts) {
    const next = line + part;
    if (line && context.measureText(next).width > width) {
      lines.push(line.trimEnd());
      line = part.trimStart();
    } else line = next;
  }
  if (line) lines.push(line.trimEnd());
  return lines;
}

export async function makeStoryCard(room: RoomResult, artwork: HTMLImageElement): Promise<File> {
  await Promise.all([document.fonts.ready, artwork.decode()]);

  const canvas = document.createElement('canvas');
  canvas.width = storyWidth * 2;
  canvas.height = storyHeight * 2;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not create story card canvas');
  const ctx = context;
  ctx.scale(2, 2);
  ctx.textBaseline = 'top';

  function box(x: number, y: number, width: number, height: number, radius: number, color: string) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function write(text: string, x: number, y: number, size: number, weight: number, color = '#141414', width?: number) {
    ctx.font = weight + ' ' + size + 'px ' + fontFamily;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y, width);
  }

  ctx.fillStyle = room.wash;
  ctx.fillRect(0, 0, storyWidth, storyHeight);
  ctx.fillStyle = room.color;
  ctx.fillRect(0, 0, storyWidth, 10);
  write('The Little Museum', 32, 39, 29, 700);
  ctx.textAlign = 'right';
  write('Zone ' + room.zoneNo, 508, 49, 16, 700);
  ctx.textAlign = 'left';
  box(28, 94, 484, 782, 26, '#ffffff');

  const art = { x: 46, y: 112, width: 448, height: 278 };
  box(art.x, art.y, art.width, art.height, 16, room.wash);
  const scale = Math.min(art.width / artwork.naturalWidth, art.height / artwork.naturalHeight);
  const width = artwork.naturalWidth * scale;
  const height = artwork.naturalHeight * scale;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(art.x, art.y, art.width, art.height, 16);
  ctx.clip();
  ctx.drawImage(artwork, art.x + (art.width - width) / 2, art.y + (art.height - height) / 2, width, height);
  ctx.restore();

  const ink = '#141414';
  const muted = '#535353';
  write('ห้องของคุณคือ', 52, 412, 16, 700, muted);
  write(room.name, 52, 438, 33, 700, ink, 436);
  write(room.subtitle, 52, 483, 19, 600, muted, 436);

  let tagX = 52;
  for (const trait of room.traits) {
    ctx.font = '600 15px ' + fontFamily;
    const tagWidth = ctx.measureText(trait).width + 24;
    box(tagX, 515, tagWidth, 33, 16, room.wash);
    write(trait, tagX + 12, 524, 15, 600);
    tagX += tagWidth + 8;
  }
  ctx.fillStyle = '#e2e2e2';
  ctx.fillRect(52, 570, 436, 1);

  let y = 591;
  for (const [label, copy] of [['ลักษณะของคุณ', room.personality], ['เกี่ยวกับห้องนี้', room.meaning]]) {
    write(label, 52, y, 17, 700);
    y += 28;
    ctx.font = '400 17px ' + fontFamily;
    for (const line of wrapText(ctx, copy, 436)) {
      write(line, 52, y, 17, 400, muted);
      y += 25;
    }
    y += 18;
  }

  write('INNER CHILD 29', 32, 904, 18, 700);
  ctx.textAlign = 'right';
  write(window.location.host, 508, 908, 13, 500, muted, 282);

  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Could not export story card');
  return new File([blob], 'inner-child-29-zone-' + room.zoneNo + '.png', { type: 'image/png' });
}
