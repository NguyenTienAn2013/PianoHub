import { AlertTriangle, Check, Loader2, MessageSquareWarning, X } from 'lucide-react';
import { useState } from 'react';
import type {
  AppealRecord,
  ExamSubmissionState,
  GeneratedExam,
} from '../types/exam';
import {
  formatScoreVi,
  getMcqOptionLayout,
  scoreToVietnameseWords,
} from '../utils/examUtils';

interface AiExamPaperProps {
  exam: GeneratedExam;
  submission: ExamSubmissionState;
  showAnswerKey: boolean;
  grading: boolean;
  onUpdateSubmission: (updater: (prev: ExamSubmissionState) => ExamSubmissionState) => void;
  onSubmitAppeal: (payload: {
    targetType: 'mcq' | 'essay';
    questionNumber: number;
    studentReason: string;
  }) => Promise<void>;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function AiExamPaper({
  exam,
  submission,
  showAnswerKey,
  grading,
  onUpdateSubmission,
  onSubmitAppeal,
}: AiExamPaperProps) {
  const [appealTarget, setAppealTarget] = useState<{ type: 'mcq' | 'essay'; number: number } | null>(null);
  const [appealReason, setAppealReason] = useState('');
  const [appealSubmitting, setAppealSubmitting] = useState(false);
  const [appealError, setAppealError] = useState<string | null>(null);

  const graded = submission.gradedResult;
  const subjectLabel =
    exam.config.subject === 'both'
      ? 'Lịch sử & Địa lí'
      : exam.config.subject === 'dia-li'
        ? 'Địa lí'
        : 'Lịch sử';

  const handleOpenAppeal = (type: 'mcq' | 'essay', number: number) => {
    setAppealTarget({ type, number });
    setAppealReason('');
    setAppealError(null);
  };

  const handleSendAppeal = async () => {
    if (!appealTarget) return;
    if (appealReason.trim().length < 5) {
      setAppealError('Bạn vui lòng nêu rõ lý do khiếu nại (ít nhất 5 kí tự).');
      return;
    }
    setAppealSubmitting(true);
    setAppealError(null);
    try {
      await onSubmitAppeal({
        targetType: appealTarget.type,
        questionNumber: appealTarget.number,
        studentReason: appealReason.trim(),
      });
      setAppealTarget(null);
      setAppealReason('');
    } catch (err) {
      setAppealError(err instanceof Error ? err.message : 'Chưa gửi được khiếu nại. Vui lòng thử lại.');
    } finally {
      setAppealSubmitting(false);
    }
  };

  const getAppealsFor = (type: 'mcq' | 'essay', num: number): AppealRecord[] =>
    (graded?.appeals ?? []).filter((a) => a.targetType === type && a.questionNumber === num);

  return (
    <div className="exam-paper-shell mx-auto max-w-[210mm] space-y-6">
      {/* ================================================================= */}
      {/* PAGE 1: ĐỀ THI CHÍNH THỨC (AUTHENTIC A4 FORMAT)                   */}
      {/* ================================================================= */}
      <article className="exam-paper rounded-xl border border-slate-300 bg-white px-5 py-7 sm:px-12 sm:py-10 text-slate-950 shadow-sm space-y-5">
        {/* A. 2-Column Borderless Header Table */}
        <table className="w-full border-collapse text-[13px] sm:text-[14px]">
          <tbody>
            <tr>
              <td className="w-[46%] align-top text-center pr-3">
                <p className="uppercase">{exam.config.departmentName}</p>
                <p className="font-bold uppercase">{exam.config.schoolName}</p>
                <div className="mx-auto my-1 h-px w-24 bg-slate-900" aria-hidden="true" />
                <p className="mt-2 font-bold uppercase">ĐỀ CHÍNH THỨC</p>
                <p className="italic text-[12px] text-slate-700">
                  (Đề thi có {showAnswerKey ? 2 : 1} trang)
                </p>
              </td>
              <td className="w-[54%] align-top text-center pl-3">
                <p className="font-bold uppercase">{exam.config.examTitle}</p>
                <p className="font-bold uppercase">NĂM HỌC {exam.config.schoolYear}</p>
                <p className="mt-0.5 font-semibold">Môn: {subjectLabel} – Lớp: 8</p>
                <p className="italic text-[12.5px]">
                  Thời gian làm bài: {exam.config.durationMinutes} phút (không kể thời gian phát đề)
                </p>
                <div className="mt-2 inline-block border border-slate-900 px-3 py-0.5 text-[12.5px] font-bold">
                  Mã đề: {exam.config.examCode}
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* B. Student Info & Score Table */}
        <div className="border border-slate-900 text-[13.5px]">
          <div className="grid gap-2 border-b border-slate-900 px-3 py-2 sm:grid-cols-[1fr_110px_110px]">
            <label className="flex items-baseline gap-1.5">
              <span className="whitespace-nowrap">Họ và tên:</span>
              <input
                type="text"
                value={submission.studentName}
                onChange={(e) => onUpdateSubmission((p) => ({ ...p, studentName: e.target.value }))}
                placeholder="................................................"
                className="no-print min-w-0 flex-1 border-b border-dotted border-slate-500 bg-transparent px-1 text-sm focus:outline-none focus:border-teal-700"
              />
              <span className="hidden print:inline font-semibold">{submission.studentName || '...........................'}</span>
            </label>
            <label className="flex items-baseline gap-1">
              <span className="whitespace-nowrap">Lớp:</span>
              <input
                type="text"
                value={submission.studentClass}
                onChange={(e) => onUpdateSubmission((p) => ({ ...p, studentClass: e.target.value }))}
                placeholder="8A..."
                className="no-print min-w-0 flex-1 border-b border-dotted border-slate-500 bg-transparent px-1 text-sm focus:outline-none focus:border-teal-700"
              />
              <span className="hidden print:inline font-semibold">{submission.studentClass || '.......'}</span>
            </label>
            <label className="flex items-baseline gap-1">
              <span className="whitespace-nowrap">SBD:</span>
              <input
                type="text"
                value={submission.studentId}
                onChange={(e) => onUpdateSubmission((p) => ({ ...p, studentId: e.target.value }))}
                placeholder="......"
                className="no-print min-w-0 flex-1 border-b border-dotted border-slate-500 bg-transparent px-1 text-sm focus:outline-none focus:border-teal-700"
              />
              <span className="hidden print:inline font-semibold">{submission.studentId || '.......'}</span>
            </label>
          </div>

          <div className="grid sm:grid-cols-[200px_1fr] divide-y sm:divide-y-0 sm:divide-x divide-slate-900">
            <div className="px-3 py-2 text-center space-y-0.5">
              <p className="font-bold text-[12.5px] uppercase">Điểm</p>
              {graded ? (
                <>
                  <p className="font-bold text-lg text-red-700 tabular-nums">
                    {formatScoreVi(graded.totalScore)} / {formatScoreVi(graded.maxScore)}
                  </p>
                  <p className="italic text-[12px] text-slate-800">
                    ({scoreToVietnameseWords(graded.totalScore)})
                  </p>
                </>
              ) : (
                <p className="text-[12px] italic text-slate-500 py-2">
                  Bằng số: ...... · Bằng chữ: ...........
                </p>
              )}
            </div>
            <div className="px-3 py-2">
              <p className="font-bold text-[12.5px] uppercase">Lời phê của giáo viên</p>
              {graded ? (
                <p className="mt-1 text-[13.5px] leading-snug text-slate-900">
                  {graded.teacherComment}
                  <span className="ml-2 text-xs text-slate-600 tabular-nums">
                    (TN: {formatScoreVi(graded.mcqScore)}đ · TL: {formatScoreVi(graded.essayScore)}đ)
                  </span>
                </p>
              ) : (
                <p className="mt-2 border-b border-dotted border-slate-400 h-5" aria-hidden="true" />
              )}
            </div>
          </div>
        </div>

        {/* C. Section I — Multiple Choice */}
        <section className="space-y-4 pt-1">
          <h2 className="text-[15px] font-bold uppercase tracking-tight">
            I. PHẦN TRẮC NGHIỆM ({formatScoreVi(exam.mcqSectionPoints)} điểm)
          </h2>
          <p className="italic text-[13.5px] -mt-2">
            Khoanh tròn vào chữ cái đứng trước câu trả lời đúng nhất. Mỗi câu đúng được {formatScoreVi(exam.mcqPointsEach)} điểm.
          </p>

          <div className="space-y-4">
            {exam.mcqs.map((q) => {
              const layout = getMcqOptionLayout(q.options);
              const gridClass =
                layout === '4col'
                  ? 'grid-cols-2 sm:grid-cols-4'
                  : layout === '2col'
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1';
              const picked = submission.mcqAnswers[q.number];
              const mResult = graded?.mcqResults.find((r) => r.number === q.number);
              const itemAppeals = getAppealsFor('mcq', q.number);
              const isAppealing = appealTarget?.type === 'mcq' && appealTarget.number === q.number;

              return (
                <div key={q.number} className="space-y-1.5 text-[14.5px]">
                  <p className="leading-snug">
                    <strong>Câu {q.number}:</strong> {q.question}
                  </p>

                  <div className={`grid gap-x-4 gap-y-1.5 pl-1 ${gridClass}`}>
                    {LETTERS.map((letter) => {
                      const selected = picked === letter;
                      const isCorrectKey = q.correctKey === letter;
                      let stateStyle = 'hover:bg-slate-100 border-transparent';

                      if (mResult) {
                        if (isCorrectKey) {
                          stateStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                        } else if (selected && !isCorrectKey) {
                          stateStyle = 'border-red-400 bg-red-50 text-red-900';
                        }
                      } else if (selected) {
                        stateStyle = 'border-teal-700 bg-teal-50 font-semibold text-teal-950';
                      }

                      return (
                        <button
                          key={letter}
                          type="button"
                          disabled={grading}
                          onClick={() =>
                            onUpdateSubmission((prev) => ({
                              ...prev,
                              mcqAnswers: { ...prev.mcqAnswers, [q.number]: letter },
                            }))
                          }
                          aria-pressed={selected}
                          className={`flex items-baseline gap-1.5 rounded border px-2 py-1 text-left transition-colors ${stateStyle}`}
                        >
                          <strong className="shrink-0">{letter}.</strong>
                          <span>{q.options[letter]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Graded feedback + Appeal trigger for MCQ */}
                  {mResult && (
                    <div className="no-print font-sans mt-1.5 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            mResult.isCorrect || mResult.score > 0 ? 'text-emerald-800' : 'text-red-800'
                          }`}
                        >
                          {mResult.isCorrect || mResult.score > 0 ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          Điểm: {formatScoreVi(mResult.score)}/{formatScoreVi(mResult.maxPoints)}đ
                          {!mResult.isCorrect && ` · Đáp án chuẩn: ${mResult.correctKey}`}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleOpenAppeal('mcq', q.number)}
                          className="inline-flex items-center gap-1 text-amber-800 font-semibold hover:underline"
                        >
                          <MessageSquareWarning className="h-3.5 w-3.5" aria-hidden="true" />
                          Khiếu nại điểm
                        </button>
                      </div>

                      {q.explanation && <p className="text-slate-600">{q.explanation}</p>}

                      {itemAppeals.map((ap) => (
                        <AppealBadge key={ap.id} appeal={ap} />
                      ))}

                      {isAppealing && (
                        <AppealBox
                          reason={appealReason}
                          onChangeReason={setAppealReason}
                          submitting={appealSubmitting}
                          error={appealError}
                          onCancel={() => setAppealTarget(null)}
                          onSubmit={handleSendAppeal}
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* C. Section II — Essay */}
        <section className="space-y-5 pt-3 border-t border-slate-200">
          <h2 className="text-[15px] font-bold uppercase tracking-tight">
            II. PHẦN TỰ LUẬN ({formatScoreVi(exam.essaySectionPoints)} điểm)
          </h2>

          <div className="space-y-6">
            {exam.essays.map((eq) => {
              const studentAns = submission.essayAnswers[eq.number] ?? '';
              const eResult = graded?.essayResults.find((r) => r.number === eq.number);
              const itemAppeals = getAppealsFor('essay', eq.number);
              const isAppealing = appealTarget?.type === 'essay' && appealTarget.number === eq.number;

              return (
                <div key={eq.number} className="space-y-2.5 text-[14.5px]">
                  <p className="leading-snug">
                    <strong>
                      Câu {eq.number} ({formatScoreVi(eq.points)} điểm):
                    </strong>{' '}
                    {eq.question}
                  </p>

                  <label htmlFor={`ai-essay-${eq.number}`} className="sr-only">
                    Bài làm câu tự luận {eq.number}
                  </label>
                  <textarea
                    id={`ai-essay-${eq.number}`}
                    rows={5}
                    value={studentAns}
                    disabled={grading}
                    onChange={(e) =>
                      onUpdateSubmission((prev) => ({
                        ...prev,
                        essayAnswers: { ...prev.essayAnswers, [eq.number]: e.target.value },
                      }))
                    }
                    placeholder="Nhập câu trả lời tự luận của em tại đây để AI chấm điểm theo biểu điểm..."
                    className="no-print font-sans w-full rounded-lg border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:bg-white"
                  />

                  {/* Print-only lined answer space */}
                  <div className="hidden print:block text-[13px] whitespace-pre-wrap min-h-[120px] border-b border-dotted border-slate-400 py-1">
                    {studentAns || '........................................................................................................................'}
                  </div>

                  {/* AI Grading Result + Step Breakdown + Appeal */}
                  {eResult && (
                    <div className="no-print font-sans rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs sm:text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                        <p className="font-bold text-slate-900 tabular-nums">
                          Kết quả AI chấm:{' '}
                          <span className="text-red-700">
                            {formatScoreVi(eResult.score)} / {formatScoreVi(eResult.maxPoints)} điểm
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => handleOpenAppeal('essay', eq.number)}
                          className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors"
                        >
                          <MessageSquareWarning className="h-3.5 w-3.5" aria-hidden="true" />
                          Khiếu nại điểm chấm
                        </button>
                      </div>

                      <p className="text-slate-800 leading-relaxed">{eResult.feedback}</p>

                      {eResult.stepBreakdown.length > 0 && (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-xs">
                            <thead>
                              <tr className="border-b border-slate-200 text-left text-slate-500">
                                <th className="py-1.5 pr-3 font-semibold">Ý chấm</th>
                                <th className="py-1.5 pr-3 font-semibold">Nhận xét</th>
                                <th className="py-1.5 text-right font-semibold">Điểm</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200/70">
                              {eResult.stepBreakdown.map((st, idx) => (
                                <tr key={idx}>
                                  <td className="py-1.5 pr-3 font-medium text-slate-800">{st.label}</td>
                                  <td className="py-1.5 pr-3 text-slate-600">{st.comment}</td>
                                  <td className="py-1.5 text-right font-mono tabular-nums text-slate-900 whitespace-nowrap">
                                    {formatScoreVi(st.earned)}/{formatScoreVi(st.max)}đ
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {eResult.missingPoints.length > 0 && (
                        <p className="text-xs text-red-800">
                          <strong>Ý còn thiếu:</strong> {eResult.missingPoints.join('; ')}
                        </p>
                      )}

                      {itemAppeals.map((ap) => (
                        <AppealBadge key={ap.id} appeal={ap} />
                      ))}

                      {isAppealing && (
                        <AppealBox
                          reason={appealReason}
                          onChangeReason={setAppealReason}
                          submitting={appealSubmitting}
                          error={appealError}
                          onCancel={() => setAppealTarget(null)}
                          onSubmit={handleSendAppeal}
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* D. Official Exam End Footer */}
        <footer className="pt-6 text-center space-y-1.5">
          <p className="font-bold tracking-widest text-[14px]">--- HẾT ---</p>
          <p className="italic text-[12.5px] text-slate-700">
            (Thí sinh không được sử dụng tài liệu. Cán bộ coi thi không giải thích gì thêm).
          </p>
          <p className="pt-4 text-[12px] text-slate-500 text-right tabular-nums">
            Trang 1/{showAnswerKey ? 2 : 1}
          </p>
        </footer>
      </article>

      {/* ================================================================= */}
      {/* PAGE 2: ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM (SEPARATE PAGE ON PRINT)          */}
      {/* ================================================================= */}
      {showAnswerKey && (
        <article className="exam-paper exam-page-break rounded-xl border border-slate-300 bg-white px-5 py-7 sm:px-12 sm:py-10 text-slate-950 shadow-sm space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-[16px] font-bold uppercase">
              ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM ĐỀ {exam.config.examTitle}
            </h2>
            <p className="font-semibold text-[13.5px]">
              Môn: {subjectLabel} – Lớp 8 · Năm học {exam.config.schoolYear} · Mã đề: {exam.config.examCode}
            </p>
          </div>

          {/* Horizontal MCQ Key Table */}
          <section className="space-y-2">
            <h3 className="text-[14.5px] font-bold uppercase">
              I. PHẦN TRẮC NGHIỆM ({formatScoreVi(exam.mcqSectionPoints)} điểm)
            </h3>
            <p className="italic text-[13px]">
              Mỗi câu trả lời đúng được {formatScoreVi(exam.mcqPointsEach)} điểm.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-900 text-center text-[13px] tabular-nums">
                <tbody>
                  <tr className="bg-slate-100 font-bold">
                    <th className="border border-slate-900 px-2 py-1.5 text-left whitespace-nowrap">Câu</th>
                    {exam.mcqs.map((q) => (
                      <th key={q.number} className="border border-slate-900 px-2 py-1.5 min-w-[30px]">
                        {q.number}
                      </th>
                    ))}
                  </tr>
                  <tr>
                    <td className="border border-slate-900 px-2 py-1.5 text-left font-bold whitespace-nowrap">Đáp án</td>
                    {exam.mcqs.map((q) => (
                      <td key={q.number} className="border border-slate-900 px-2 py-1.5 font-bold text-teal-900">
                        {q.correctKey}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3-Column Essay Rubric Table */}
          <section className="space-y-2">
            <h3 className="text-[14.5px] font-bold uppercase">
              II. PHẦN TỰ LUẬN ({formatScoreVi(exam.essaySectionPoints)} điểm)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-900 text-[13.5px]">
                <thead>
                  <tr className="bg-slate-100 font-bold">
                    <th className="w-[100px] border border-slate-900 px-3 py-2 text-center">Câu / Ý</th>
                    <th className="border border-slate-900 px-3 py-2 text-left">Nội dung cần đạt (Lời giải chi tiết)</th>
                    <th className="w-[80px] border border-slate-900 px-3 py-2 text-center">Điểm</th>
                  </tr>
                </thead>
                <tbody>
                  {exam.essays.map((eq) =>
                    eq.rubric.map((step, idx) => (
                      <tr key={`${eq.number}-${idx}`}>
                        {idx === 0 && (
                          <td
                            rowSpan={eq.rubric.length}
                            className="border border-slate-900 px-3 py-2 text-center font-bold align-top"
                          >
                            Câu {eq.number}
                            <br />
                            <span className="font-normal text-xs">({formatScoreVi(eq.points)}đ)</span>
                          </td>
                        )}
                        <td className="border border-slate-900 px-3 py-2 leading-snug">
                          <strong>{step.label}:</strong> {step.content}
                        </td>
                        <td className="border border-slate-900 px-3 py-2 text-center font-mono tabular-nums align-top whitespace-nowrap">
                          {formatScoreVi(step.points)}đ
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <p className="italic text-[12.5px] text-slate-700 pt-1">
              * Lưu ý: Học sinh làm cách khác đúng vẫn cho điểm tối đa.
            </p>
          </section>

          <p className="pt-4 text-[12px] text-slate-500 text-right tabular-nums">
            Trang 2/2
          </p>
        </article>
      )}
    </div>
  );
}

function AppealBadge({ appeal }: { appeal: AppealRecord }) {
  const style =
    appeal.verdict === 'accepted'
      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
      : appeal.verdict === 'partial'
        ? 'border-amber-300 bg-amber-50 text-amber-900'
        : 'border-slate-300 bg-white text-slate-800';

  const verdictLabel =
    appeal.verdict === 'accepted'
      ? 'Chấp nhận khiếu nại'
      : appeal.verdict === 'partial'
        ? 'Chấp nhận một phần'
        : 'Giữ nguyên điểm';

  return (
    <div className={`rounded-lg border p-3 text-xs space-y-1 ${style}`}>
      <p className="font-bold flex items-center gap-1.5 tabular-nums">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Kết quả phúc khảo: {verdictLabel} ({formatScoreVi(appeal.previousScore)}đ → {formatScoreVi(appeal.newScore)}đ)
      </p>
      <p><strong>Lý do em gửi:</strong> {appeal.studentReason}</p>
      <p><strong>Phản hồi tổ trưởng:</strong> {appeal.explanation}</p>
    </div>
  );
}

function AppealBox({
  reason,
  onChangeReason,
  submitting,
  error,
  onCancel,
  onSubmit,
}: {
  reason: string;
  onChangeReason: (val: string) => void;
  submitting: boolean;
  error: string | null;
  onCancel: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3 space-y-2.5">
      <label className="block text-xs font-semibold text-amber-950">
        Nhập lý do khiếu nại (chỉ rõ ý đúng em đã viết hoặc chỗ AI chấm sót):
      </label>
      <textarea
        rows={3}
        value={reason}
        onChange={(e) => onChangeReason(e.target.value)}
        placeholder="Ví dụ: Em đã nêu đầy đủ việc Nguyễn Huệ đánh tan quân Xiêm và quân Thanh nhưng diễn đạt ngắn gọn hơn đáp án mẫu..."
        className="w-full rounded-md border border-amber-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-amber-700 focus:outline-none"
      />
      {error && <p className="text-xs text-red-700 font-medium">{error}</p>}
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Hủy
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={submitting}
          className="inline-flex items-center gap-1.5 rounded-md bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800 disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />}
          Gửi phúc khảo AI
        </button>
      </div>
    </div>
  );
}
