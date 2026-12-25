export type Subject = 'dia-li' | 'lich-su';
export type QuestionType = 'mcq' | 'true-false' | 'short-answer' | 'essay';
export type OptionKey = 'A' | 'B' | 'C' | 'D';
export type AppView = 'practice' | 'review' | 'ai-exam' | 'summary';
export type StudyMode = 'learn' | 'exam';
export type SubjectFilter = 'all' | Subject;
export type TypeFilter = 'all' | QuestionType;

export interface McqOption {
  key: OptionKey;
  text: string;
}

export interface BaseQuestion {
  id: string;
  subject: Subject;
  sectionLabel: string;
  numberLabel: string;
  type: QuestionType;
  prompt: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: McqOption[];
  correctKey: OptionKey;
  explanation?: string;
}

export interface TrueFalseStatement {
  key: string; // 'a', 'b', 'c', ...
  text: string;
  correct: boolean;
  note?: string;
}

export interface SummaryTableSection {
  heading: string;
  items: string[];
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  passageTitle?: string;
  passage?: string;
  passageCitation?: string;
  summaryTable?: SummaryTableSection[];
  statements: TrueFalseStatement[];
}

export interface TableData {
  title: string;
  unitNote?: string;
  headers: string[];
  rows: {
    label: string;
    values: string[];
  }[];
}

export interface ShortAnswerSubItem {
  key: string;
  label: string;
  placeholder: string;
  expectedAnswers: string[];
  numericCheck?: {
    value: number;
    tolerance: number;
  };
  unit?: string;
  solutionText: string;
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short-answer';
  table: TableData;
  subItems: ShortAnswerSubItem[];
  fullSolution: string[];
}

export interface EssaySection {
  heading?: string;
  bullets: string[];
}

export interface EssayQuestion extends BaseQuestion {
  type: 'essay';
  sections: EssaySection[];
  hint?: string;
}

export type Question =
  | McqQuestion
  | TrueFalseQuestion
  | ShortAnswerQuestion
  | EssayQuestion;

export interface QuestionAnswer {
  /** Selected option key for MCQ (stores the ORIGINAL option key so shuffle never breaks grading). */
  mcqChoice?: OptionKey;
  /** Map of statement key -> user boolean choice for True/False. */
  tfChoices?: Record<string, boolean>;
  /** Map of sub-item key -> raw text input for Short Answer. */
  shortInputs?: Record<string, string>;
  /** Whether the user revealed/checked the solution for Short Answer. */
  shortRevealed?: boolean;
  /** Whether the user marked this essay as reviewed/mastered. */
  essayReviewed?: boolean;
  /** Whether the user revealed the essay model answer. */
  essayRevealed?: boolean;
}

export interface PersistedProgress {
  answers: Record<string, QuestionAnswer>;
  starredIds: string[];
  studyMode: StudyMode;
  examSubmitted: boolean;
  examDurationSec: number;
  examRemainingSec: number;
  shuffleEnabled: boolean;
  lastUpdated: number;
}

export interface QuestionEvaluation {
  answered: boolean;
  partiallyAnswered: boolean;
  isCorrect: boolean | null; // null if self-graded essay or not yet gradable
  score: number; // earned points / items
  total: number; // total gradable items in this question
  wrongSubKeys: string[];
}

export interface SummaryStats {
  totalQuestions: number;
  answeredQuestions: number;
  correctQuestions: number;
  wrongQuestions: number;
  totalPoints: number;
  earnedPoints: number;
  accuracyPercent: number;
  bySubject: Record<
    Subject,
    {
      total: number;
      answered: number;
      correct: number;
      wrong: number;
      earnedPoints: number;
      totalPoints: number;
    }
  >;
  byType: Record<
    QuestionType,
    {
      total: number;
      answered: number;
      correct: number;
      wrong: number;
    }
  >;
}

export interface FlashcardItem {
  id: string;
  questionId: string;
  subject: Subject;
  type: QuestionType;
  categoryLabel: string;
  front: string;
  frontSub?: string;
  back: string;
  backNote?: string;
}
