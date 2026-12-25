import type { GeneratedMcqItem, GradedExamResult, GradedMcqResult } from '../types/exam';

/** Chooses optimal A4 column layout for MCQ options per HD_2562390a.txt rules. */
export function getMcqOptionLayout(options: GeneratedMcqItem['options']): '4col' | '2col' | '1col' {
  const texts = [options.A, options.B, options.C, options.D];
  const maxLen = Math.max(...texts.map((t) => t.trim().length));
  if (maxLen <= 18) return '4col';
  if (maxLen <= 44) return '2col';
  return '1col';
}

/** Formats decimal number with Vietnamese comma, e.g. 7.25 -> "7,25". */
export function formatScoreVi(score: number): string {
  const rounded = Math.round(score * 100) / 100;
  return rounded.toString().replace('.', ',');
}

const DIGITS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

/** Converts an exam score (0..10) into Vietnamese words for the grading header box. */
export function scoreToVietnameseWords(score: number): string {
  const clamped = Math.max(0, Math.min(10, Math.round(score * 100) / 100));
  if (clamped === 10) return 'Mười điểm';
  const whole = Math.floor(clamped);
  const decimal = Math.round((clamped - whole) * 100);
  if (decimal === 0) {
    return `${capitalize(DIGITS_VI[whole])} điểm`;
  }
  if (decimal === 50) {
    return `${capitalize(DIGITS_VI[whole])} phẩy năm điểm`;
  }
  if (decimal === 25) {
    return `${capitalize(DIGITS_VI[whole])} phẩy hai lăm điểm`;
  }
  if (decimal === 75) {
    return `${capitalize(DIGITS_VI[whole])} phẩy bảy lăm điểm`;
  }
  const tens = Math.floor(decimal / 10);
  const ones = decimal % 10;
  const decStr =
    ones === 0
      ? DIGITS_VI[tens]
      : `${DIGITS_VI[tens]} ${ones === 5 ? 'lăm' : DIGITS_VI[ones]}`;
  return `${capitalize(DIGITS_VI[whole])} phẩy ${decStr} điểm`;
}

function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/** Round any score to nearest 0.25 step per Vietnamese THCS rubric guidelines. */
export function roundToQuarterPoint(score: number, maxPoints: number): number {
  const clamped = Math.max(0, Math.min(maxPoints, score));
  return Math.min(maxPoints, Math.round(clamped * 4) / 4);
}

/** Deterministically grades MCQ section with zero AI hallucination. */
export function gradeMcqSection(
  mcqs: readonly GeneratedMcqItem[],
  studentAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>
): { results: GradedMcqResult[]; totalScore: number } {
  let totalScore = 0;
  const results: GradedMcqResult[] = mcqs.map((q) => {
    const chosen = studentAnswers[q.number] ?? '';
    const isCorrect = chosen === q.correctKey;
    const score = isCorrect ? q.points : 0;
    totalScore += score;
    return {
      number: q.number,
      studentChoice: chosen,
      correctKey: q.correctKey,
      score,
      maxPoints: q.points,
      isCorrect,
    };
  });
  return {
    results,
    totalScore: Math.round(totalScore * 100) / 100,
  };
}

/** Recalculates totals after an AI appeal adjusts an MCQ or Essay score. */
export function recalculateGradedTotals(result: GradedExamResult): GradedExamResult {
  const mcqScore = Math.round(result.mcqResults.reduce((sum, m) => sum + m.score, 0) * 100) / 100;
  const essayScore = Math.round(result.essayResults.reduce((sum, e) => sum + e.score, 0) * 100) / 100;
  const totalScore = Math.min(result.maxScore, Math.round((mcqScore + essayScore) * 100) / 100);
  return {
    ...result,
    mcqScore,
    essayScore,
    totalScore,
  };
}

/** Validates point allocation for an exam: default 0.25/MCQ, rest essay = 10 total. */
export function computeExamPointPlan(mcqCount: number): {
  mcqPointsEach: number;
  mcqSectionPoints: number;
  essaySectionPoints: number;
} {
  const safeMcq = Math.max(4, Math.min(28, Math.round(mcqCount)));
  const mcqPointsEach = 0.25;
  const mcqSectionPoints = Math.round(safeMcq * mcqPointsEach * 100) / 100;
  const essaySectionPoints = Math.round((10 - mcqSectionPoints) * 100) / 100;
  return { mcqPointsEach, mcqSectionPoints, essaySectionPoints };
}
