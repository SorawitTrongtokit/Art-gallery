import test from 'node:test';
import assert from 'node:assert/strict';
import { availableBeforeOpening } from '../src/lib/access';

test('only About Us and Personality Quiz bypass the visitor gate', () => {
  for (const path of ['/', '/index.html', '/personality', '/personality/']) {
    assert.ok(availableBeforeOpening(path), path);
  }
  for (const path of ['/room', '/classes', '/gallery/hugs-of-memories', '/feedback', '/media/id/display', '/personality/extra']) {
    assert.equal(availableBeforeOpening(path), false, path);
  }
});
