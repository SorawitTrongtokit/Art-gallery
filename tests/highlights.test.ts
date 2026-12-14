import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { defaultHomePage, withHighlights } from '../src/lib/home-defaults';

test('the exhibition slideshow preserves the programme order and links', () => {
  const slides = defaultHomePage.slides;
  assert.deepEqual(slides.map(s => s.placeholderImage?.split('/').pop()), [
    'exhibition-banner.webp', 'details.webp', 'artworks.webp', 'social.webp',
    'souvenirs.webp', 'toon-tone.webp', 'color.webp', 'sand.webp', 'booth-4.webp', 'quiz.webp',
  ]);
  for (const slide of slides) assert.ok(existsSync('public' + slide.placeholderImage));
  assert.equal(slides[3].href, '#contact');
  assert.match(slides[4].href!, /^https:\/\/docs\.google\.com\/forms\//);
  assert.equal(slides[9].href, '/personality');
  const href = 'https://example.org/';
  assert.equal(withHighlights({ ...defaultHomePage, slides: [{ ...slides[4], href }] }).slides[0].href, href);
});
