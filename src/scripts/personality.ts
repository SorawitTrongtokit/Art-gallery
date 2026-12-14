import { notify } from './visitor';
import {
  actThemes, chaptersBeforeQuestion, choices, questions, resultForAnswers, storyChapters,
  type Choice, type RoomResult, type StoryChapter,
} from '../lib/personality';

type Screen = 'cover' | 'story' | 'question' | 'result';

export function startLittleMuseum(root: HTMLElement) {
  function element<T extends HTMLElement = HTMLElement>(selector: string): T {
    const node = root.querySelector<T>(selector);
    if (!node) throw new Error('Missing Little Museum element ' + selector);
    return node;
  }

  function text(selector: string, value: string) {
    element(selector).textContent = value;
  }

  function setImage(image: HTMLImageElement, src: string, position = '50% 50%') {
    if (image.getAttribute('src') !== src) image.src = src;
    image.style.objectPosition = position;
    if (motion.matches) {
      image.animate([{ opacity: .5, transform: 'scale(1.025)' }, { opacity: 1, transform: 'scale(1)' }],
        { duration: 360, easing: 'ease-out' });
    }
  }

  const screens: Record<Screen, HTMLElement> = {
    cover: element('[data-screen="cover"]'),
    story: element('[data-screen="story"]'),
    question: element('[data-screen="question"]'),
    result: element('[data-screen="result"]'),
  };
  const galleryLinks: Partial<Record<RoomResult['zoneNo'], string>> = JSON.parse(root.dataset.galleryLinks ?? '{}');
  const storyImage = element<HTMLImageElement>('[data-story-image]');
  const questionImage = element<HTMLImageElement>('[data-question-image]');
  const resultImage = element<HTMLImageElement>('[data-result-image]');
  const storyNext = element<HTMLButtonElement>('[data-story-next]');
  const questionBack = element<HTMLButtonElement>('[data-question-back]');
  const progress = element<HTMLProgressElement>('[data-progress]');
  const choicesList = element('[data-choices]');
  const startButton = element<HTMLButtonElement>('[data-start]');
  const exportButton = element<HTMLButtonElement>('[data-export]');
  const cardDialog = element<HTMLDialogElement>('[data-card-dialog]');
  const previewImage = element<HTMLImageElement>('[data-card-image]');
  const download = element<HTMLAnchorElement>('[data-download-card]');
  const shareButton = element<HTMLButtonElement>('[data-share-card]');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');

  const answers = new Map<number, Choice>();
  const resume = element<HTMLButtonElement>('[data-resume]');
  const saveKey = 'little-museum:d744bad';
  function saveProgress() {
    const pattern = Array.from(answers.values()).join('');
    const canResume = pattern.length > 0 && pattern.length < questions.length;
    resume.hidden = !canResume;
    resume.textContent = 'ทำต่อข้อที่ ' + (pattern.length + 1);
    text('[data-start-label]', canResume ? 'เริ่มใหม่' : 'เปิดกล่องความทรงจำ');
    startButton.classList.toggle('museum-button-primary', !canResume);
    try {
      if (canResume) sessionStorage.setItem(saveKey, pattern);
      else sessionStorage.removeItem(saveKey);
    } catch { /* Private browsing may disable storage. */ }
  }
  try {
    const saved = sessionStorage.getItem(saveKey);
    if (saved && saved.length < questions.length && /^[ABCD]+$/.test(saved)) {
      [...saved].forEach((letter, index) => answers.set(questions[index].id, letter as Choice));
      saveProgress();
    }
  } catch { /* The quiz also works without persistence. */ }
  resume.addEventListener('click', () => {
    if (pausedAt !== undefined) {
      showQuestion(pausedAt);
      pausedAt = undefined;
      return;
    }
    const before = chaptersBeforeQuestion.get(answers.size);
    if (before) openChapter(before);
    else showQuestion(answers.size);
  });
  let screen: Screen = 'cover';
  let chapter = storyChapters.act1;
  let slideIndex = 0;
  let questionIndex = 0;
  let pausedAt: number | undefined;
  let choosing = false;
  let result: RoomResult | undefined;
  let card: { file: File; url: string } | undefined;

  const scene = element('.memory-scene');
  function transitionScene(message: string, after: () => void) {
    if (!motion.matches) return after();
    scene.hidden = false;
    text('.memory-scene p', message);
    const panel = screens[screen];
    panel.inert = true;
    window.setTimeout(() => {
      scene.hidden = true;
      panel.inert = false;
      after();
    }, 1180);
  }

  function show(next: Screen) {
    if (next !== screen) {
      screens[screen].hidden = true;
      screen = next;
      screens[screen].hidden = false;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    screens[screen].querySelector<HTMLElement>('[data-screen-heading]')?.focus({ preventScroll: true });
  }

  function setPalette({ color, wash }: { color: string; wash: string }) {
    root.style.setProperty('--museum-accent', color);
    root.style.setProperty('--museum-wash', wash);
  }

  function showStorySlide() {
    const slide = chapter.slides[slideIndex];
    setPalette(actThemes[chapter.actNo]);
    setImage(storyImage, motion.matches ? slide.image : slide.image.replace('.gif', '.webp'));
    text('[data-story-act]', 'บทที่ ' + chapter.actNo + ' · ' + chapter.actLabel);
    element('[data-story-skip]').hidden = slideIndex === chapter.slides.length - 1;
    text('[data-story-page]', (slideIndex + 1) + ' / ' + chapter.slides.length);
    text('#museum-story-heading', slide.caption);
    text('[data-story-text]', slide.text);
    storyNext.textContent = slideIndex + 1 < chapter.slides.length ? 'อ่านต่อ' : 'ไปยังคำถาม';
    show('story');
    if (motion.matches) screens.story.animate([
      { transform: 'perspective(1100px) rotateY(25deg)', opacity:.55, transformOrigin:'left' },
      { transform: 'perspective(1100px) rotateY(0)', opacity:1, transformOrigin:'left' },
    ], { duration:440, easing:'ease-out' });
  }

  function openChapter(next: StoryChapter) {
    chapter = next;
    slideIndex = 0;
    showStorySlide();
  }

  function showQuestion(index: number) {
    questionIndex = index;
    const question = questions[index];
    const theme = actThemes[question.actNo];
    setPalette(theme);
    setImage(questionImage, question.image);
    text('[data-question-act]', 'บทที่ ' + question.actNo + ' · ' + question.scene);
    element('[data-pause]').hidden = index === 0;
    if (questions[index + 1]) new Image().src = questions[index + 1].image;
    text('[data-question-count]', (index + 1) + ' / ' + questions.length);
    text('#museum-question-heading', question.text);
    progress.value = index + 1;
    questionBack.textContent = index === 0 ? 'กลับไปหน้าเริ่มต้น' : 'ย้อนกลับ';

    choicesList.replaceChildren(...choices.map((letter, position) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'museum-choice';
      button.dataset.choice = letter;
      button.style.setProperty('--choice-delay', position * 26 + 'ms');
      button.setAttribute('aria-pressed', String(answers.get(question.id) === letter));
      const badge = document.createElement('span');
      badge.className = 'museum-choice-letter';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = letter;
      const label = document.createElement('span');
      label.textContent = question.choices[letter];
      button.append(badge, label);
      button.addEventListener('click', () => choose(letter));
      return button;
    }));
    show('question');
  }

  function choose(letter: Choice) {
    if (screen !== 'question' || choosing || screens.question.inert) return;
    choosing = true;
    answers.set(questions[questionIndex].id, letter);
    saveProgress();
    choicesList.querySelectorAll<HTMLButtonElement>('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.choice === letter));
      button.setAttribute('aria-disabled', 'true');
    });

    const advance = () => {
      choosing = false;
      const next = questionIndex + 1;
      if (next === questions.length) {
        transitionScene('กำลังรวบรวมความทรงจำ…', showResult);
        return;
      }
      const interlude = chaptersBeforeQuestion.get(next);
      if (interlude) openChapter(interlude);
      else showQuestion(next);
    };
    if (motion.matches) window.setTimeout(advance, 160);
    else advance();
  }

  function showResult() {
    result = { ...resultForAnswers(answers) };
    setPalette(result);
    setImage(resultImage, result.image);
    resultImage.alt = 'ภาพประกอบห้อง ' + result.name;
    text('[data-result-zone]', 'Zone ' + result.zoneNo);
    text('#museum-result-heading', result.name);
    text('[data-result-subtitle]', result.subtitle);
    text('[data-result-personality]', result.personality);
    text('[data-result-meaning]', result.meaning);
    element('[data-result-traits]').replaceChildren(...result.traits.map(trait => {
      const item = document.createElement('li');
      item.textContent = trait;
      return item;
    }));
    element<HTMLAnchorElement>('[data-result-link]').href = galleryLinks[result.zoneNo] ?? '/room';
    root.querySelectorAll<HTMLImageElement>('[data-stamp]').forEach(img => {
      img.hidden = img.dataset.stamp !== result?.zoneNo;
    });
    show('result');
  }

  function reset() {
    pausedAt = undefined;
    answers.clear();
    saveProgress();
    result = undefined;
    if (card) URL.revokeObjectURL(card.url);
    card = undefined;
    previewImage.removeAttribute('src');
    download.removeAttribute('href');
    text('[data-export-status]', '');
    setPalette(actThemes[1]);
  }

  startButton.addEventListener('click', () => {
    reset();
    transitionScene('เปิดกล่องความทรงจำ', () => openChapter(storyChapters.act1));
  });
  element('[data-story-skip]').addEventListener('click', () => showQuestion(chapter.nextQIdx));
  element('[data-pause]').addEventListener('click', () => {
    if (choosing) return;
    pausedAt = questionIndex;
    resume.textContent = 'ทำต่อข้อที่ ' + (pausedAt + 1);
    show('cover');
  });
  screens.question.addEventListener('keydown', event => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    const key = event.key.toUpperCase();
    const choice = choices.find((letter, index) => key === letter || key === String(index + 1));
    if (choice) choose(choice);
  });
  storyNext.addEventListener('click', () => {
    if (slideIndex + 1 === chapter.slides.length) showQuestion(chapter.nextQIdx);
    else {
      slideIndex += 1;
      showStorySlide();
    }
  });
  element('[data-story-back]').addEventListener('click', () => {
    if (slideIndex > 0) {
      slideIndex -= 1;
      showStorySlide();
    } else if (chapter.nextQIdx > 0) showQuestion(chapter.nextQIdx - 1);
    else show('cover');
  });
  questionBack.addEventListener('click', () => {
    if (choosing) return;
    if (questionIndex === 0) {
      saveProgress();
      show('cover');
    }
    else showQuestion(questionIndex - 1);
  });
  element('[data-restart]').addEventListener('click', () => {
    reset();
    show('cover');
  });

  exportButton.addEventListener('click', async () => {
    const room = result;
    if (!room) return;
    exportButton.disabled = true;
    text('[data-export-status]', 'กำลังจัดทำการ์ด…');

    try {
      if (!card) {
        const { makeStoryCard } = await import('./personality-card');
        const file = await makeStoryCard(room, resultImage);
        if (result !== room) return;
        card = { file, url: URL.createObjectURL(file) };
      }
      previewImage.src = card.url;
      download.href = card.url;
      download.download = card.file.name;
      shareButton.hidden = typeof navigator.share !== 'function' || !navigator.canShare?.({ files: [card.file] });
      text('[data-share-status]', '');
      text('[data-export-status]', '');
      cardDialog.showModal();
    } catch {
      if (result === room) text('[data-export-status]', 'สร้างการ์ดไม่สำเร็จ ลองกดอีกครั้งได้เลย');
    } finally {
      exportButton.disabled = false;
    }
  });

  download.addEventListener('click', () => notify('เริ่มดาวน์โหลดการ์ดแล้ว'));
  shareButton.addEventListener('click', async () => {
    if (!card || !result) return;
    try {
      await navigator.share({ files: [card.file], title: 'INNER CHILD 29 — ' + result.name });
    } catch (error) {
      if (!(error instanceof Error) || error.name !== 'AbortError') {
        text('[data-share-status]', 'แชร์รูปไม่สำเร็จ กดบันทึกรูปลงเครื่องได้');
      }
    }
  });

  element('[data-close-card]').addEventListener('click', () => cardDialog.close());
  cardDialog.addEventListener('click', event => {
    if (event.target === cardDialog) cardDialog.close();
  });
  cardDialog.addEventListener('close', () => exportButton.focus({ preventScroll: true }));
  startButton.disabled = false;
}
