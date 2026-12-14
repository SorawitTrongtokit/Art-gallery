import assert from 'node:assert/strict';
import test from 'node:test';
import { defaultHome } from '../src/lib/home-defaults';
import { highlightedCopy, storyHeading, storyParagraphs } from '../src/lib/story';

test('scrapbook preserves all published words and punctuation', () => {
  for (const copy of [defaultHome.storyIntro, ...defaultHome.steps.map(step => step.text)]) {
    const parts = storyParagraphs(copy);
    assert.ok(parts.length >= 3);
    assert.equal(parts.map(highlightedCopy).map(({before, highlight, after}) =>
      before + (highlight ?? '') + (after ?? '')).join(''), copy);
  }
});

test('admin headings and manual paragraph breaks take precedence', () => {
  assert.deepEqual(storyHeading('ชื่อ (ทดสอบ)'), {title: 'ชื่อ (ทดสอบ)', english: undefined});
  assert.equal(storyHeading(defaultHome.storyTitle).english, 'About the Exhibition');
  assert.deepEqual(storyParagraphs('วันวาน\n\nวันนี้'), ['วันวาน\n\n', 'วันนี้']);
  assert.deepEqual(storyParagraphs('เรื่องใหม่'), ['เรื่องใหม่']);
});
