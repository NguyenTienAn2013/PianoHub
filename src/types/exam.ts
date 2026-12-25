export type ExamSubjectConfig = 'both' | 'dia-li' | 'lich-su';
export type ExamDifficulty = 'basic' | 'standard' | 'advanced';

export interface ExamConfig {
  departmentName: string;
  schoolName: string;
  examTitle: string;
  schoolYear: string;
  subject: ExamSubjectConfig;
  durationMinutes: number;
  examCode: string;
  mcqCount: number;
  essayCount: number;
  difficulty: ExamDifficulty;
}

export interface GeneratedMcqItem {
  number: number;
  subject: 'dia-li' | 'lich-su';
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctKey: 'A' | 'B' | 'C' | 'D';
  points: number;
  explanation?: string;
}

export interface EssayRubricStep {
  label: string;
  content: string;
  points: number;
}

export interface GeneratedEssayItem {
  number: number;
  subject: 'dia-li' | 'lich-su';
  question: string;
  points: number;
  rubric: EssayRubricStep[];
  sampleAnswer: string;
  hasDataTable?: {
    title: string;
    headers: string[];
    rows: { label: string; values: string[] }[];
  };
}

export interface GeneratedExam {
  id: string;
  createdAt: number;
  config: ExamConfig;
  totalPoints: number;
  mcqSectionPoints: number;
  essaySectionPoints: number;
  mcqPointsEach: number;
  pageCount: number;
  mcqs: GeneratedMcqItem[];
  essays: GeneratedEssayItem[];
}

export interface AppealRecord {
  id: string;
  timestamp: number;
  targetType: 'mcq' | 'essay';
  questionNumber: number;
  studentReason: string;
  previousScore: number;
  newScore: number;
  verdict: 'accepted' | 'partial' | 'rejected';
  explanation: string;
  adjustedFeedback: string;
}

export interface GradedMcqResult {
  number: number;
  studentChoice: string;
  correctKey: string;
  score: number;
  maxPoints: number;
  isCorrect: boolean;
  appealNote?: string;
}

export interface GradedEssayResult {
  number: number;
  score: number;
  maxPoints: number;
  feedback: string;
  achievedPoints: string[];
  missingPoints: string[];
  stepBreakdown: {
    label: string;
    earned: number;
    max: number;
    comment: string;
  }[];
}

export interface GradedExamResult {
  gradedAt: number;
  totalScore: number;
  maxScore: number;
  mcqScore: number;
  essayScore: number;
  teacherComment: string;
  mcqResults: GradedMcqResult[];
  essayResults: GradedEssayResult[];
  appeals: AppealRecord[];
}

export interface ExamSubmissionState {
  studentName: string;
  studentClass: string;
  studentId: string;
  mcqAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  essayAnswers: Record<number, string>;
  gradedResult: GradedExamResult | null;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
  isError?: boolean;
}
