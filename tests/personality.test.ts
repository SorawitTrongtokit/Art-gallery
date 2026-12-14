import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { chaptersBeforeQuestion, choices, questions, resultForAnswers, type Choice } from '../src/lib/personality';

function resultZone(pattern: string) {
  assert.equal(pattern.length, questions.length);
  const answers = new Map([...pattern].map((letter, index) => [questions[index].id, letter as Choice] as const));
  return resultForAnswers(answers).zoneNo;
}

test('the museum keeps the 21 questions, four answers and updated story interludes', () => {
  assert.deepEqual(questions.map(question => question.id), Array.from({ length: 21 }, (_, index) => index + 1));
  assert.ok(questions.every(question => choices.every(letter => question.choices[letter].length > 0)));
  assert.deepEqual([...chaptersBeforeQuestion].map(([index, chapter]) => [index, chapter.slides.length]), [
    [0, 3], [6, 1], [8, 1], [16, 1], [20, 2],
  ]);
});

test('the source scoring leads to all seven exhibition zones and resolves ties with the source hash', () => {
  const outcomes = [
    ['ADACABBAADDACABAAACAA', '01'],
    ['BAADACCABAAADACABADAA', '02'],
    ['CABAADDACAABAADACBAAA', '03'],
    ['DACABAAADAACABAADCABA', '04'],
    ['AADACAABAAADACABADACB', '05'],
    ['ABAADAACABBAADACAAADC', '06'],
    ['ACABAAADACCABAADAABAD', '07'],
  ];
  for (const [pattern, zone] of outcomes) assert.equal(resultZone(pattern), zone);

  assert.equal(resultZone('B'.repeat(21)), '07');
  assert.equal(resultZone('C'.repeat(21)), '06');
  // All seven rooms get the same score when every answer is A.
  assert.equal(resultZone('A'.repeat(21)), '01');
});

test('all question illustrations and animated and reduced motion stories exist', () => {
  assert.equal(new Set(questions.map(q => q.image)).size, 21);
  for (const q of questions) assert.ok(existsSync('public' + q.image), q.image);
  for (const chapter of chaptersBeforeQuestion.values()) {
    for (const { image } of chapter.slides) {
      assert.ok(existsSync('public' + image));
      assert.ok(existsSync('public' + image.replace('.gif', '.webp')));
    }
  }
});
