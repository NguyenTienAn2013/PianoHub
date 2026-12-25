import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS } from '../data/questions';
import {
  buildFlashcards,
  buildReviewQueue,
  checkShortAnswerSubItem,
  computeSummaryStats,
  evaluateQuestion,
  filterQuestions,
  formatDuration,
  getDisplayOptions,
  parseFlexibleNumber,
} from './quizLogic';
import type { McqQuestion, ShortAnswerQuestion, TrueFalseQuestion } from '../types';

test('dataset matches exact syllabus counts and structure', () => {
  const dlMcq = filterQuestions(ALL_QUESTIONS, 'dia-li', 'mcq');
  const dlTf = filterQuestions(ALL_QUESTIONS, 'dia-li', 'true-false') as TrueFalseQuestion[];
  const dlSa = filterQuestions(ALL_QUESTIONS, 'dia-li', 'short-answer');
  const dlEssay = filterQuestions(ALL_QUESTIONS, 'dia-li', 'essay');

  const lsMcq = filterQuestions(ALL_QUESTIONS, 'lich-su', 'mcq');
  const lsTf = filterQuestions(ALL_QUESTIONS, 'lich-su', 'true-false') as TrueFalseQuestion[];
  const lsEssay = filterQuestions(ALL_QUESTIONS, 'lich-su', 'essay');

  assert.equal(dlMcq.length, 20);
  assert.equal(dlTf.length, 2);
  assert.equal(dlTf[0].statements.length, 10);
  assert.equal(dlTf[1].statements.length, 4);
  assert.equal(dlSa.length, 2);
  assert.equal(dlEssay.length, 3);

  assert.equal(lsMcq.length, 20);
  assert.equal(lsTf.length, 8);
  assert.equal(lsTf.every((q) => q.statements.length === 4), true);
  assert.equal(lsEssay.length, 5);
});

test('key MCQ answers match attached file accurately', () => {
  const dlQ7 = ALL_QUESTIONS.find((q) => q.id === 'dl-p1-q7') as McqQuestion;
  const lsQ6 = ALL_QUESTIONS.find((q) => q.id === 'ls-pa-q6') as McqQuestion;
  const dlQ1 = ALL_QUESTIONS.find((q) => q.id === 'dl-p1-q1') as McqQuestion;
  const lsQ20 = ALL_QUESTIONS.find((q) => q.id === 'ls-pa-q20') as McqQuestion;

  assert.equal(dlQ7.correctKey, 'C');
  assert.equal(lsQ6.correctKey, 'A');
  assert.equal(dlQ1.correctKey, 'C');
  assert.equal(lsQ20.correctKey, 'D');
});

test('true/false notes from attached file are preserved verbatim', () => {
  const dlTf1 = ALL_QUESTIONS.find((q) => q.id === 'dl-p2-q1') as TrueFalseQuestion;
  const dlTf2 = ALL_QUESTIONS.find((q) => q.id === 'dl-p2-q2') as TrueFalseQuestion;

  const stmtC = dlTf1.statements.find((s) => s.key === 'c');
  assert.equal(stmtC?.correct, false);
  assert.equal(stmtC?.note, 'Hai vành đai sinh khoáng lớn là Thái Bình Dương và Địa Trung Hải');

  const stmtA = dlTf2.statements.find((s) => s.key === 'a');
  assert.equal(stmtA?.correct, false);
  assert.equal(stmtA?.note, 'Trên 20°C, trừ vùng núi cao');
});

test('parseFlexibleNumber handles Vietnamese comma/dot formats', () => {
  assert.equal(parseFlexibleNumber('3.632,6'), 3632.6);
  assert.equal(parseFlexibleNumber('3632,6 m³/s'), 3632.6);
  assert.equal(parseFlexibleNumber('1.670'), 1670);
  assert.equal(parseFlexibleNumber('12,8°C'), 12.8);
  assert.equal(parseFlexibleNumber('12.8'), 12.8);
  assert.equal(parseFlexibleNumber(''), null);
});

test('short answer evaluation checks Sông Hồng and Hà Nội calculations', () => {
  const songHong = ALL_QUESTIONS.find((q) => q.id === 'dl-p3-q1') as ShortAnswerQuestion;
  const haNoi = ALL_QUESTIONS.find((q) => q.id === 'dl-p3-q2') as ShortAnswerQuestion;

  assert.equal(checkShortAnswerSubItem(songHong.subItems[2], '3.632,6'), true);
  assert.equal(checkShortAnswerSubItem(songHong.subItems[2], '3632.6'), true);
  assert.equal(checkShortAnswerSubItem(songHong.subItems[2], '4000'), false);

  assert.equal(checkShortAnswerSubItem(haNoi.subItems[0], '12,8'), true);
  assert.equal(checkShortAnswerSubItem(haNoi.subItems[1], '1.670 mm'), true);
});

test('evaluateQuestion scores true/false per individual statement', () => {
  const dlTf2 = ALL_QUESTIONS.find((q) => q.id === 'dl-p2-q2') as TrueFalseQuestion;
  const partial = evaluateQuestion(dlTf2, {
    tfChoices: { a: false, b: true, c: false, d: true },
  });
  assert.equal(partial.answered, true);
  assert.equal(partial.isCorrect, false);
  assert.equal(partial.score, 3);
  assert.equal(partial.total, 4);
  assert.deepEqual(partial.wrongSubKeys, ['c']);
});

test('shuffle keeps all original options intact and deterministic per seed', () => {
  const dlQ1 = ALL_QUESTIONS.find((q) => q.id === 'dl-p1-q1') as McqQuestion;
  const s1 = getDisplayOptions(dlQ1.options, dlQ1.id, true, 42);
  const s2 = getDisplayOptions(dlQ1.options, dlQ1.id, true, 42);
  assert.deepEqual(s1, s2);
  assert.deepEqual(
    s1.map((o) => o.key).sort(),
    ['A', 'B', 'C', 'D']
  );
});

test('computeSummaryStats and buildReviewQueue deduplicate wrong and starred items', () => {
  const answers = {
    'dl-p1-q1': { mcqChoice: 'C' as const }, // correct
    'dl-p1-q2': { mcqChoice: 'B' as const }, // wrong
    'ls-pa-q1': { mcqChoice: 'A' as const }, // wrong
  };
  const stats = computeSummaryStats(ALL_QUESTIONS, answers);
  assert.equal(stats.answeredQuestions, 3);
  assert.equal(stats.correctQuestions, 1);
  assert.equal(stats.wrongQuestions, 2);

  const queue = buildReviewQueue(ALL_QUESTIONS, answers, ['dl-p1-q2', 'dl-p4-q1']);
  assert.deepEqual(queue.wrongIds, ['dl-p1-q2', 'ls-pa-q1']);
  assert.deepEqual(queue.starredIds, ['dl-p1-q2', 'dl-p4-q1']);
  assert.deepEqual(queue.combinedIds, ['dl-p1-q2', 'dl-p4-q1', 'ls-pa-q1']);
});

test('buildFlashcards builds flashcards from essays, true/false, short-answer, and mcq', () => {
  const essayCards = buildFlashcards(ALL_QUESTIONS, 'all', 'essay');
  assert.equal(essayCards.length, 8);
  const tfCards = buildFlashcards(ALL_QUESTIONS, 'dia-li', 'true-false');
  assert.equal(tfCards.length, 14); // 10 + 4
});

test('formatDuration renders MM:SS cleanly', () => {
  assert.equal(formatDuration(0), '00:00');
  assert.equal(formatDuration(65), '01:05');
  assert.equal(formatDuration(2700), '45:00');
});
