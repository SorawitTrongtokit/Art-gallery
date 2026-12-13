import assert from 'node:assert/strict';
import { test } from 'node:test';
import { artworkSchema, emptyArtwork } from '../src/lib/catalog.ts';
import { inspectCsv, csvColumns, importDrafts } from '../src/lib/csv.ts';

const portraitId = '1183c418-8454-4d5f-a69e-aca59ea3cc69';
test('portraits are optional, validated and removable', () => {
  assert.ok(artworkSchema.safeParse(emptyArtwork).success);
  assert.ok(artworkSchema.safeParse({ ...emptyArtwork, portraitId: null }).success);
  assert.ok(!artworkSchema.safeParse({ ...emptyArtwork, portraitId: 'not-an-id' }).success);
});

test('CSV updates preserve portrait and dimensions when changing the artwork', () => {
  const csv = csvColumns.join(',') + '\nIC-001,06,Title,Artist,Digital,,Story,work.jpg,Alt';
  const { rows, issues } = inspectCsv(csv, ['work.jpg'], new Map([['IC-001', {
    revision: null, archived: false, imageId: null, portraitId, size: '30 × 40',
  }]]));
  assert.deepEqual(issues, []);
  const [draft] = importDrafts(rows, new Map([['IC-001', null]]), new Map([['work.jpg','c894630d-64fe-4313-8530-97fdf0fb6d8a']]));
  assert.equal(draft.kind, 'artwork');
  assert.equal(draft.data.portraitId, portraitId);
  assert.equal(draft.data.size, '30 × 40');
});
