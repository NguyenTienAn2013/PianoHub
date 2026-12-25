import type {
  FlashcardItem,
  McqOption,
  OptionKey,
  Question,
  QuestionAnswer,
  QuestionEvaluation,
  QuestionType,
  ShortAnswerSubItem,
  Subject,
  SubjectFilter,
  SummaryStats,
  TypeFilter,
} from '../types';

export const DEFAULT_EXAM_DURATION_SEC = 45 * 60; // 45 phút

/** Deterministic seeded PRNG (Mulberry32) so shuffle is reproducible per seed. */
export function createSeededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleArray<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function filterQuestions(
  questions: readonly Question[],
  subject: SubjectFilter,
  type: TypeFilter,
  restrictToIds?: readonly string[] | null
): Question[] {
  const idSet = restrictToIds ? new Set(restrictToIds) : null;
  return questions.filter((q) => {
    if (subject !== 'all' && q.subject !== subject) return false;
    if (type !== 'all' && q.type !== type) return false;
    if (idSet && !idSet.has(q.id)) return false;
    return true;
  });
}

export interface ShuffledOptionsResult {
  options: McqOption[];
  displayLetters: OptionKey[];
}

export function getDisplayOptions(
  options: readonly McqOption[],
  questionId: string,
  shuffleEnabled: boolean,
  shuffleSeed: number
): McqOption[] {
  if (!shuffleEnabled) return [...options];
  const hash = hashString(`${shuffleSeed}:${questionId}`);
  return shuffleArray(options, createSeededRng(hash));
}

export function orderQuestions(
  questions: readonly Question[],
  shuffleEnabled: boolean,
  shuffleSeed: number
): Question[] {
  if (!shuffleEnabled) return [...questions];
  return shuffleArray(questions, createSeededRng(shuffleSeed));
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Parses Vietnamese or standard decimal numbers, e.g. "3.632,6" -> 3632.6, "12,8°C" -> 12.8. */
export function parseFlexibleNumber(raw: string): number | null {
  if (!raw || !raw.trim()) return null;
  // Extract first number-like sequence including separators
  const match = raw.trim().replace(/\s+/g, '').match(/-?\d[\d.,]*/);
  if (!match) return null;
  let numStr = match[0];

  const lastComma = numStr.lastIndexOf(',');
  const lastDot = numStr.lastIndexOf('.');

  if (lastComma !== -1 && lastDot !== -1) {
    if (lastComma > lastDot) {
      // Vietnamese format: 3.632,6 -> remove dots, comma to dot
      numStr = numStr.replace(/\./g, '').replace(',', '.');
    } else {
      // US format: 3,632.6 -> remove commas
      numStr = numStr.replace(/,/g, '');
    }
  } else if (lastComma !== -1) {
    // Only comma: e.g. 12,8 -> 12.8
    numStr = numStr.replace(',', '.');
  } else if (lastDot !== -1) {
    // Only dot: if exactly 3 digits follow the last dot (e.g. 1.670 or 9.246), treat as thousands separator
    const parts = numStr.split('.');
    if (parts.length > 2 || (parts.length === 2 && parts[1].length === 3 && Number(parts[0]) >= 1)) {
      numStr = numStr.replace(/\./g, '');
    }
  }

  const value = Number(numStr);
  return Number.isFinite(value) ? value : null;
}

export function checkShortAnswerSubItem(subItem: ShortAnswerSubItem, rawInput: string): boolean {
  const normalized = rawInput.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalized) return false;

  if (subItem.expectedAnswers.some((ans) => ans.toLowerCase().trim() === normalized)) {
    return true;
  }

  if (subItem.numericCheck) {
    const parsed = parseFlexibleNumber(rawInput);
    if (parsed !== null) {
      return Math.abs(parsed - subItem.numericCheck.value) <= subItem.numericCheck.tolerance;
    }
  }
  return false;
}

export function evaluateQuestion(
  question: Question,
  answer?: QuestionAnswer
): QuestionEvaluation {
  if (!answer) {
    return {
      answered: false,
      partiallyAnswered: false,
      isCorrect: null,
      score: 0,
      total: question.type === 'true-false' ? question.statements.length : question.type === 'short-answer' ? question.subItems.length : question.type === 'mcq' ? 1 : 0,
      wrongSubKeys: [],
    };
  }

  if (question.type === 'mcq') {
    if (!answer.mcqChoice) {
      return { answered: false, partiallyAnswered: false, isCorrect: null, score: 0, total: 1, wrongSubKeys: [] };
    }
    const correct = answer.mcqChoice === question.correctKey;
    return {
      answered: true,
      partiallyAnswered: false,
      isCorrect: correct,
      score: correct ? 1 : 0,
      total: 1,
      wrongSubKeys: correct ? [] : ['mcq'],
    };
  }

  if (question.type === 'true-false') {
    const choices = answer.tfChoices ?? {};
    let answeredCount = 0;
    let correctCount = 0;
    const wrongSubKeys: string[] = [];

    for (const stmt of question.statements) {
      if (typeof choices[stmt.key] === 'boolean') {
        answeredCount++;
        if (choices[stmt.key] === stmt.correct) {
          correctCount++;
        } else {
          wrongSubKeys.push(stmt.key);
        }
      }
    }

    const total = question.statements.length;
    const fullyAnswered = answeredCount === total;
    return {
      answered: fullyAnswered,
      partiallyAnswered: answeredCount > 0 && answeredCount < total,
      isCorrect: answeredCount === 0 ? null : fullyAnswered ? correctCount === total : wrongSubKeys.length > 0 ? false : null,
      score: correctCount,
      total,
      wrongSubKeys,
    };
  }

  if (question.type === 'short-answer') {
    const inputs = answer.shortInputs ?? {};
    let filledCount = 0;
    let correctCount = 0;
    const wrongSubKeys: string[] = [];

    for (const sub of question.subItems) {
      const val = inputs[sub.key] ?? '';
      if (val.trim().length > 0) {
        filledCount++;
        if (checkShortAnswerSubItem(sub, val)) {
          correctCount++;
        } else {
          wrongSubKeys.push(sub.key);
        }
      }
    }

    const total = question.subItems.length;
    const revealed = Boolean(answer.shortRevealed);
    const fullyAnswered = filledCount === total || revealed;

    return {
      answered: fullyAnswered,
      partiallyAnswered: filledCount > 0 && !fullyAnswered,
      isCorrect:
        filledCount === 0 && !revealed
          ? null
          : filledCount === total
            ? correctCount === total
            : wrongSubKeys.length > 0
              ? false
              : null,
      score: correctCount,
      total,
      wrongSubKeys,
    };
  }

  // Essay is self-checked
  const reviewed = Boolean(answer.essayReviewed);
  return {
    answered: reviewed,
    partiallyAnswered: Boolean(answer.essayRevealed) && !reviewed,
    isCorrect: null,
    score: 0,
    total: 0,
    wrongSubKeys: [],
  };
}

export function isQuestionWrong(question: Question, answer?: QuestionAnswer): boolean {
  const ev = evaluateQuestion(question, answer);
  if (ev.total === 0) return false;
  if (ev.wrongSubKeys.length > 0) return true;
  if (ev.answered && ev.isCorrect === false) return true;
  return false;
}

export function computeSummaryStats(
  questions: readonly Question[],
  answers: Record<string, QuestionAnswer>
): SummaryStats {
  const bySubject: SummaryStats['bySubject'] = {
    'dia-li': { total: 0, answered: 0, correct: 0, wrong: 0, earnedPoints: 0, totalPoints: 0 },
    'lich-su': { total: 0, answered: 0, correct: 0, wrong: 0, earnedPoints: 0, totalPoints: 0 },
  };
  const byType: SummaryStats['byType'] = {
    mcq: { total: 0, answered: 0, correct: 0, wrong: 0 },
    'true-false': { total: 0, answered: 0, correct: 0, wrong: 0 },
    'short-answer': { total: 0, answered: 0, correct: 0, wrong: 0 },
    essay: { total: 0, answered: 0, correct: 0, wrong: 0 },
  };

  let answeredQuestions = 0;
  let correctQuestions = 0;
  let wrongQuestions = 0;
  let totalPoints = 0;
  let earnedPoints = 0;

  for (const q of questions) {
    const ev = evaluateQuestion(q, answers[q.id]);
    const wrong = isQuestionWrong(q, answers[q.id]);

    bySubject[q.subject].total++;
    byType[q.type].total++;
    totalPoints += ev.total;
    earnedPoints += ev.score;
    bySubject[q.subject].totalPoints += ev.total;
    bySubject[q.subject].earnedPoints += ev.score;

    if (ev.answered) {
      answeredQuestions++;
      bySubject[q.subject].answered++;
      byType[q.type].answered++;
    }
    if (ev.answered && ev.isCorrect === true) {
      correctQuestions++;
      bySubject[q.subject].correct++;
      byType[q.type].correct++;
    }
    if (wrong) {
      wrongQuestions++;
      bySubject[q.subject].wrong++;
      byType[q.type].wrong++;
    }
  }

  return {
    totalQuestions: questions.length,
    answeredQuestions,
    correctQuestions,
    wrongQuestions,
    totalPoints,
    earnedPoints,
    accuracyPercent: totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0,
    bySubject,
    byType,
  };
}

export function buildReviewQueue(
  questions: readonly Question[],
  answers: Record<string, QuestionAnswer>,
  starredIds: readonly string[]
): {
  wrongIds: string[];
  starredIds: string[];
  combinedIds: string[];
} {
  const starSet = new Set(starredIds);
  const wrongIds: string[] = [];
  const validStarredIds: string[] = [];
  const combined: string[] = [];
  const seen = new Set<string>();

  for (const q of questions) {
    const wrong = isQuestionWrong(q, answers[q.id]);
    const starred = starSet.has(q.id);
    if (wrong) wrongIds.push(q.id);
    if (starred) validStarredIds.push(q.id);
    if ((wrong || starred) && !seen.has(q.id)) {
      seen.add(q.id);
      combined.push(q.id);
    }
  }

  return {
    wrongIds,
    starredIds: validStarredIds,
    combinedIds: combined,
  };
}

export function buildFlashcards(
  questions: readonly Question[],
  subject: SubjectFilter = 'all',
  typeFilter: TypeFilter = 'all'
): FlashcardItem[] {
  const cards: FlashcardItem[] = [];

  for (const q of questions) {
    if (subject !== 'all' && q.subject !== subject) continue;
    if (typeFilter !== 'all' && q.type !== typeFilter) continue;

    if (q.type === 'essay') {
      const answerLines: string[] = [];
      for (const sec of q.sections) {
        if (sec.heading) answerLines.push(sec.heading);
        for (const b of sec.bullets) {
          answerLines.push(`- ${b}`);
        }
      }
      cards.push({
        id: `fc-${q.id}`,
        questionId: q.id,
        subject: q.subject,
        type: q.type,
        categoryLabel: `${q.sectionLabel} · ${q.numberLabel}`,
        front: q.prompt,
        back: answerLines.join('\n'),
      });
    } else if (q.type === 'true-false') {
      for (const stmt of q.statements) {
        cards.push({
          id: `fc-${q.id}-${stmt.key}`,
          questionId: q.id,
          subject: q.subject,
          type: q.type,
          categoryLabel: `${q.sectionLabel} · ${q.numberLabel} (${stmt.key})`,
          front: stmt.text,
          frontSub: 'Mệnh đề này Đúng hay Sai?',
          back: stmt.correct ? 'ĐÚNG' : 'SAI',
          backNote: stmt.note,
        });
      }
    } else if (q.type === 'short-answer') {
      cards.push({
        id: `fc-${q.id}`,
        questionId: q.id,
        subject: q.subject,
        type: q.type,
        categoryLabel: `${q.sectionLabel} · ${q.numberLabel}`,
        front: q.table.title,
        frontSub: q.prompt,
        back: q.fullSolution.join('\n'),
      });
    } else if (q.type === 'mcq') {
      const correctOpt = q.options.find((o) => o.key === q.correctKey);
      cards.push({
        id: `fc-${q.id}`,
        questionId: q.id,
        subject: q.subject,
        type: q.type,
        categoryLabel: `${q.sectionLabel} · ${q.numberLabel}`,
        front: q.prompt,
        back: `${q.correctKey}. ${correctOpt?.text ?? ''}`,
        backNote: q.explanation,
      });
    }
  }

  return cards;
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getSubjectDisplay(subject: Subject): string {
  return subject === 'dia-li' ? 'Địa lí 8' : 'Lịch sử 8';
}

export function getTypeDisplay(type: QuestionType): string {
  switch (type) {
    case 'mcq':
      return 'ABCD';
    case 'true-false':
      return 'Đúng – Sai';
    case 'short-answer':
      return 'Trả lời ngắn';
    case 'essay':
      return 'Tự luận';
  }
}
