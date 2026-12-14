import { notify } from './visitor';
let current = 0;

export function openFeedback(key: string) {
  const root = document.querySelector<HTMLElement>('#feedback');
  if (!root) return;
  root.hidden = true;
  const session = ++current;
  const heart = root.querySelector<HTMLButtonElement>('[data-heart]')!;
  const retry = root.querySelector<HTMLButtonElement>('[data-retry]')!;
  const form = root.querySelector('form')!;
  const send = form.querySelector('button')!;
  const field = form.querySelector('textarea')!;
  const status = root.querySelector('p')!;
  const list = root.querySelector('ul')!;
  form.reset();
  list.replaceChildren();
  heart.textContent = '♡ ส่งหัวใจ';
  heart.setAttribute('aria-pressed', 'false');

  async function update(action: 'read' | 'like' | 'unlike' | 'comment') {
    retry.hidden = true;
    send.disabled = heart.disabled = field.readOnly = true;
    status.textContent = action === 'read' ? 'กำลังโหลด…' : 'กำลังบันทึก…';
    try {
      const response = await fetch('/feedback', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, action, body: action === 'comment' ? field.value : undefined }),
      });
      if (!response.ok) {
        if (response.status === 429 && current === session) {
          status.textContent = 'กรุณาเว้นระยะ 10 วินาทีระหว่างข้อความ';
          return;
        }
        throw new Error();
      }
      const data: { liked: boolean; count: number; comments: string[] } = await response.json();
      if (current !== session) return;
      root!.hidden = false;
      heart.setAttribute('aria-pressed', String(data.liked));
      heart.textContent = (data.liked ? '♥ ส่งแล้ว' : '♡ ส่งหัวใจ') + ' · ' + data.count;
      list.replaceChildren(...data.comments.map(text => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      }));
      if (action === 'comment') {
        notify('ส่งความคิดเห็นแล้ว');
        form.reset();
        list.scrollTop = 0;
      }
      status.textContent = data.comments.length ? 'ความคิดเห็นล่าสุด (' + data.comments.length + ')' : 'ยังไม่มีความคิดเห็น';
    } catch {
      if (current !== session) return;
      status.textContent = 'เชื่อมต่อไม่ได้ กรุณาโหลดอีกครั้ง';
      retry.hidden = false;
    } finally {
      if (current === session) {
        send.disabled = heart.disabled = !retry.hidden;
        field.readOnly = false;
      }
    }
  }
  retry.onclick = () => update('read');
  heart.onclick = () => update(heart.getAttribute('aria-pressed') === 'true' ? 'unlike' : 'like');
  form.onsubmit = event => {
    event.preventDefault();
    if (send.disabled) return;
    if (!field.value.trim()) {
      status.textContent = 'กรุณาพิมพ์ข้อความก่อนส่ง';
      return;
    }
    void update('comment');
  };
  void update('read');
}
