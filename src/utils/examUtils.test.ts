import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeExamPointPlan,
  formatScoreVi,
  getMcqOptionLayout,
  gradeMcqSection,
  recalculateGradedTotals,
  roundToQuarterPoint,
  scoreToVietnameseWords,
} from './examUtils';
import type { GeneratedMcqItem, GradedExamResult } from '../types/exam';

test('getMcqOptionLayout chooses 4col, 2col, or 1col per A4 exam standard', () => {
  assert.equal(getMcqOptionLayout({ A: '1/4.', B: '2/3.', C: '3/4.', D: '3/5.' }), '4col');
  assert.equal(
    getMcqOptionLayout({
      A: 'tây – đông và vòng cung.',
      B: 'tây bắc – đông nam và vòng cung.',
      C: 'đông bắc – tây nam.',
      D: 'bắc – nam.',
    }),
    '2col'
  );
  assert.equal(
    getMcqOptionLayout({
      A: 'Tổng lượng bức xạ lớn, cán cân bức xạ luôn dương, nhiệt độ trung bình cao trên 20°C.',
      B: 'Có hai mùa gió chính.',
      C: 'Lượng mưa lớn.',
      D: 'Nhiệt độ cao.',
    }),
    '1col'
  );
});

test('scoreToVietnameseWords handles integer and quarter decimals accurately', () => {
  assert.equal(scoreToVietnameseWords(10), 'Mười điểm');
  assert.equal(scoreToVietnameseWords(8), 'Tám điểm');
  assert.equal(scoreToVietnameseWords(7.5), 'Bảy phẩy năm điểm');
  assert.equal(scoreToVietnameseWords(7.25), 'Bảy phẩy hai lăm điểm');
  assert.equal(scoreToVietnameseWords(6.75), 'Sáu phẩy bảy lăm điểm');
  assert.equal(formatScoreVi(7.25), '7,25');
});

test('roundToQuarterPoint clamps and rounds to 0.25 steps', () => {
  assert.equal(roundToQuarterPoint(1.3, 2), 1.25);
  assert.equal(roundToQuarterPoint(1.88, 2), 2);
  assert.equal(roundToQuarterPoint(3, 2), 2);
  assert.equal(roundToQuarterPoint(-1, 2), 0);
});

test('gradeMcqSection grades deterministically', () => {
  const mcqs: GeneratedMcqItem[] = [
    { number: 1, subject: 'dia-li', question: 'Q1', options: { A: 'a', B: 'b', C: 'c', D: 'd' }, correctKey: 'C', points: 0.25 },
    { number: 2, subject: 'lich-su', question: 'Q2', options: { A: 'a', B: 'b', C: 'c', D: 'd' }, correctKey: 'A', points: 0.25 },
  ];
  const graded = gradeMcqSection(mcqs, { 1: 'C', 2: 'B' });
  assert.equal(graded.totalScore, 0.25);
  assert.equal(graded.results[0].isCorrect, true);
  assert.equal(graded.results[1].isCorrect, false);
});

test('recalculateGradedTotals updates totals cleanly after appeal', () => {
  const initial: GradedExamResult = {
    gradedAt: 1,
    totalScore: 6,
    maxScore: 10,
    mcqScore: 2,
    essayScore: 4,
    teacherComment: 'Tốt',
    mcqResults: [{ number: 1, studentChoice: 'A', correctKey: 'A', score: 2, maxPoints: 3, isCorrect: true }],
    essayResults: [{ number: 1, score: 5.5, maxPoints: 7, feedback: 'ok', achievedPoints: [], missingPoints: [], stepBreakdown: [] }],
    appeals: [],
  };
  const updated = recalculateGradedTotals(initial);
  assert.equal(updated.mcqScore, 2);
  assert.equal(updated.essayScore, 5.5);
  assert.equal(updated.totalScore, 7.5);
});

test('computeExamPointPlan keeps total at 10 points', () => {
  const plan12 = computeExamPointPlan(12);
  assert.equal(plan12.mcqSectionPoints, 3);
  assert.equal(plan12.essaySectionPoints, 7);

  const plan16 = computeExamPointPlan(16);
  assert.equal(plan16.mcqSectionPoints, 4);
  assert.equal(plan16.essaySectionPoints, 6);
});
