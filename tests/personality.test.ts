import assert from 'node:assert/strict';
import test from 'node:test';
import { chaptersBeforeQuestion, choices, questions, resultForAnswers, type Choice } from '../src/lib/personality';

function resultZone(pattern: string) {
  assert.equal(pattern.length, questions.length);
  const answers = new Map([...pattern].map((letter, index) => [questions[index].id, letter as Choice] as const));
  return resultForAnswers(answers).zoneNo;
}

test('the museum keeps the 21 questions, four answers and original story interludes', () => {
  assert.deepEqual(questions.map(question => question.id), Array.from({ length: 21 }, (_, index) => index + 1));
  assert.ok(questions.every(question => choices.every(letter => question.choices[letter].length > 0)));
  assert.deepEqual([...chaptersBeforeQuestion].map(([index, chapter]) => [index, chapter.slides.length]), [
    [0, 3], [6, 1], [7, 1], [16, 1], [20, 2],
  ]);
});

test('the source scoring leads to all seven exhibition zones and resolves a tie in the original order', () => {
  const outcomes = [
    ['AAAADCBAAAADCBAAAADCB', '01'],
    ['BAAACDCBAAAADCBAAAAAC', '02'],
    ['CBAAAADCBAAAADCBAAAAD', '03'],
    ['DCBAAAADCBAAAADCBAAAA', '04'],
    ['ADCBAAAADCBAAAADCBAAA', '05'],
    ['AADCBAAAADCBAAAADCBAA', '06'],
    ['AAADABAAAADCBAAAADCBA', '07'],
  ];
  for (const [pattern, zone] of outcomes) assert.equal(resultZone(pattern), zone);

  // All seven rooms get the same score when every answer is A.
  assert.equal(resultZone('A'.repeat(21)), '01');
});
