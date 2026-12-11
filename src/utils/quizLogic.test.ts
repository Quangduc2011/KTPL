import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS } from '../data/exhibitionData';
import { evaluateQuiz, isOptionCorrect, validateVideoFile } from './quizLogic';

test('isOptionCorrect returns true only for the matching answer key', () => {
  const q1 = QUIZ_QUESTIONS[0];
  assert.equal(isOptionCorrect(q1, 'B'), true);
  assert.equal(isOptionCorrect(q1, 'A'), false);
  assert.equal(isOptionCorrect(q1, null), false);
});

test('evaluateQuiz computes perfect 3/3 score correctly', () => {
  const result = evaluateQuiz(QUIZ_QUESTIONS, {
    1: 'B',
    2: 'C',
    3: 'B',
  });
  assert.equal(result.correctCount, 3);
  assert.equal(result.total, 3);
  assert.equal(result.score, 30);
  assert.equal(result.percentage, 100);
  assert.match(result.verdictTitle, /Xuất sắc/);
});

test('evaluateQuiz computes partial 2/3 and 0/3 scores accurately', () => {
  const partial = evaluateQuiz(QUIZ_QUESTIONS, {
    1: 'B',
    2: 'A',
    3: 'B',
  });
  assert.equal(partial.correctCount, 2);
  assert.equal(partial.score, 20);
  assert.match(partial.verdictTitle, /Khá tốt/);

  const zero = evaluateQuiz(QUIZ_QUESTIONS, {
    1: 'A',
    2: 'D',
    3: 'C',
  });
  assert.equal(zero.correctCount, 0);
  assert.equal(zero.score, 0);
  assert.match(zero.verdictTitle, /Khởi đầu/);
});

test('validateVideoFile accepts MP4 and WebM and rejects unsupported files', () => {
  assert.deepEqual(validateVideoFile({ name: 'bach_dang_938.mp4', type: 'video/mp4', size: 1024 }), {
    valid: true,
  });
  assert.deepEqual(validateVideoFile({ name: 'trailer.WEBM', type: 'video/webm', size: 500 }), {
    valid: true,
  });

  const invalidTxt = validateVideoFile({ name: 'notes.txt', type: 'text/plain', size: 128 });
  assert.equal(invalidTxt.valid, false);
  assert.ok(invalidTxt.errorMessage);

  const emptyMp4 = validateVideoFile({ name: 'empty.mp4', type: 'video/mp4', size: 0 });
  assert.equal(emptyMp4.valid, false);
});
