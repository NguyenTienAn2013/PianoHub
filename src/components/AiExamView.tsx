import { CheckCircle2, Eye, EyeOff, Loader2, Printer, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  AppealRecord,
  ExamConfig,
  ExamSubmissionState,
  GeneratedExam,
  GradedExamResult,
} from '../types/exam';
import { recalculateGradedTotals } from '../utils/examUtils';
import { AiExamConfigForm } from './AiExamConfigForm';
import { AiExamPaper } from './AiExamPaper';

const EXAM_STORAGE_KEY = 'lsdl8_ai_exam_state_v1';

const DEFAULT_CONFIG: ExamConfig = {
  departmentName: 'PHÒNG GD&ĐT QUẬN/HUYỆN',
  schoolName: 'TRƯỜNG THCS LỊCH SỬ & ĐỊA LÍ',
  examTitle: 'KIỂM TRA CUỐI HỌC KÌ I',
  schoolYear: '2026 – 2027',
  subject: 'both',
  durationMinutes: 60,
  examCode: '101',
  mcqCount: 12,
  essayCount: 2,
  difficulty: 'standard',
};

const EMPTY_SUBMISSION: ExamSubmissionState = {
  studentName: '',
  studentClass: '8A1',
  studentId: '',
  mcqAnswers: {},
  essayAnswers: {},
  gradedResult: null,
};

interface SavedAiExamState {
  config: ExamConfig;
  exam: GeneratedExam | null;
  submission: ExamSubmissionState;
}

function loadSavedState(): SavedAiExamState {
  if (typeof window === 'undefined') {
    return { config: DEFAULT_CONFIG, exam: null, submission: EMPTY_SUBMISSION };
  }
  try {
    const raw = window.localStorage.getItem(EXAM_STORAGE_KEY);
    if (!raw) return { config: DEFAULT_CONFIG, exam: null, submission: EMPTY_SUBMISSION };
    const parsed = JSON.parse(raw) as Partial<SavedAiExamState>;
    return {
      config: { ...DEFAULT_CONFIG, ...(parsed.config ?? {}) },
      exam: parsed.exam ?? null,
      submission: { ...EMPTY_SUBMISSION, ...(parsed.submission ?? {}) },
    };
  } catch {
    return { config: DEFAULT_CONFIG, exam: null, submission: EMPTY_SUBMISSION };
  }
}

export function AiExamView() {
  const [initial] = useState<SavedAiExamState>(loadSavedState);
  const [config, setConfig] = useState<ExamConfig>(initial.config);
  const [exam, setExam] = useState<GeneratedExam | null>(initial.exam);
  const [submission, setSubmission] = useState<ExamSubmissionState>(initial.submission);

  const [generating, setGenerating] = useState(false);
  const [grading, setGrading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  useEffect(() => {
    try {
      const payload: SavedAiExamState = { config, exam, submission };
      window.localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [config, exam, submission]);

  const handleGenerate = async () => {
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch('/api/exam/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      const data = (await res.json()) as { exam?: GeneratedExam; error?: string };
      if (!res.ok || !data.exam) {
        setError(data.error || 'Chưa tạo được đề thi. Vui lòng thử lại.');
        return;
      }
      setExam(data.exam);
      setSubmission({ ...EMPTY_SUBMISSION, studentName: submission.studentName, studentClass: submission.studentClass, studentId: submission.studentId });
      setShowAnswerKey(false);
    } catch {
      setError('Không kết nối được tới máy chủ để tạo đề. Vui lòng thử lại.');
    } finally {
      setGenerating(false);
    }
  };

  const handleGrade = async () => {
    if (!exam) return;
    setGrading(true);
    setError(null);
    try {
      const res = await fetch('/api/exam/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exam,
          mcqAnswers: submission.mcqAnswers,
          essayAnswers: submission.essayAnswers,
        }),
      });
      const data = (await res.json()) as { result?: GradedExamResult; error?: string };
      if (!res.ok || !data.result) {
        setError(data.error || 'Chưa chấm được bài làm. Vui lòng thử lại.');
        return;
      }
      setSubmission((prev) => ({ ...prev, gradedResult: data.result! }));
      setShowAnswerKey(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError('Không kết nối được tới máy chủ để chấm bài. Vui lòng thử lại.');
    } finally {
      setGrading(false);
    }
  };

  const handleSubmitAppeal = async ({
    targetType,
    questionNumber,
    studentReason,
  }: {
    targetType: 'mcq' | 'essay';
    questionNumber: number;
    studentReason: string;
  }) => {
    if (!exam || !submission.gradedResult) return;

    let bodyPayload: Record<string, unknown>;
    if (targetType === 'mcq') {
      const q = exam.mcqs.find((m) => m.number === questionNumber);
      const mr = submission.gradedResult.mcqResults.find((r) => r.number === questionNumber);
      if (!q || !mr) throw new Error('Không tìm thấy câu hỏi cần khiếu nại.');
      bodyPayload = {
        targetType: 'mcq',
        questionNumber,
        questionText: `${q.question} (A. ${q.options.A}; B. ${q.options.B}; C. ${q.options.C}; D. ${q.options.D})`,
        rubricOrKey: `Đáp án chuẩn: ${q.correctKey} (${q.points} điểm)`,
        sampleAnswer: q.explanation || `Đáp án ${q.correctKey}`,
        studentAnswer: mr.studentChoice || '(Chưa chọn)',
        previousScore: mr.score,
        maxPoints: mr.maxPoints,
        previousFeedback: mr.isCorrect ? 'Đúng' : `Chưa đúng, đáp án chuẩn ${q.correctKey}`,
        studentReason,
      };
    } else {
      const eq = exam.essays.find((e) => e.number === questionNumber);
      const er = submission.gradedResult.essayResults.find((r) => r.number === questionNumber);
      if (!eq || !er) throw new Error('Không tìm thấy câu tự luận cần khiếu nại.');
      bodyPayload = {
        targetType: 'essay',
        questionNumber,
        questionText: eq.question,
        rubricOrKey: eq.rubric.map((r) => `${r.label}: ${r.content} (${r.points}đ)`).join('\n'),
        sampleAnswer: eq.sampleAnswer,
        studentAnswer: submission.essayAnswers[questionNumber] || '(Bỏ trống)',
        previousScore: er.score,
        maxPoints: er.maxPoints,
        previousFeedback: er.feedback,
        studentReason,
      };
    }

    const res = await fetch('/api/exam/appeal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyPayload),
    });
    const data = (await res.json()) as { appeal?: AppealRecord; error?: string };
    if (!res.ok || !data.appeal) {
      throw new Error(data.error || 'Không thể xử lý khiếu nại lúc này.');
    }

    const ap = data.appeal;
    setSubmission((prev) => {
      if (!prev.gradedResult) return prev;
      const nextResult: GradedExamResult = {
        ...prev.gradedResult,
        mcqResults: prev.gradedResult.mcqResults.map((r) =>
          ap.targetType === 'mcq' && r.number === ap.questionNumber
            ? { ...r, score: ap.newScore, isCorrect: ap.newScore >= r.maxPoints }
            : r
        ),
        essayResults: prev.gradedResult.essayResults.map((r) =>
          ap.targetType === 'essay' && r.number === ap.questionNumber
            ? { ...r, score: ap.newScore, feedback: ap.adjustedFeedback || r.feedback }
            : r
        ),
        appeals: [...prev.gradedResult.appeals, ap],
      };
      return {
        ...prev,
        gradedResult: recalculateGradedTotals(nextResult),
      };
    });
  };

  return (
    <div className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      <AiExamConfigForm
        config={config}
        onChange={setConfig}
        generating={generating}
        error={error}
        onGenerate={handleGenerate}
      />

      {exam && (
        <>
          {/* Action bar above A4 sheet */}
          <div className="no-print mx-auto max-w-[210mm] flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleGrade}
                disabled={grading}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-amber-800 disabled:opacity-60 transition-colors"
              >
                {grading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    AI đang chấm bài...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {submission.gradedResult ? 'Chấm lại bằng AI' : 'Nộp bài & Chấm điểm AI'}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowAnswerKey((v) => !v)}
                aria-pressed={showAnswerKey}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {showAnswerKey ? (
                  <>
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                    Ẩn trang đáp án
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    Xem đáp án &amp; biểu điểm
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                In / Lưu PDF A4
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubmission({ ...EMPTY_SUBMISSION, studentName: submission.studentName, studentClass: submission.studentClass, studentId: submission.studentId });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                title="Xóa bài làm để làm lại đề này"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Làm lại đề
              </button>
            </div>
          </div>

          <AiExamPaper
            exam={exam}
            submission={submission}
            showAnswerKey={showAnswerKey}
            grading={grading}
            onUpdateSubmission={setSubmission}
            onSubmitAppeal={handleSubmitAppeal}
          />
        </>
      )}
    </div>
  );
}
