import { Clock, RotateCcw, Shuffle } from 'lucide-react';
import type { StudyMode, SubjectFilter, TypeFilter } from '../types';
import { formatDuration } from '../utils/quizLogic';

interface WorkspaceToolbarProps {
  subjectFilter: SubjectFilter;
  onSubjectChange: (value: SubjectFilter) => void;
  typeFilter: TypeFilter;
  onTypeChange: (value: TypeFilter) => void;
  studyMode: StudyMode;
  onModeChange: (mode: StudyMode) => void;
  shuffleEnabled: boolean;
  onToggleShuffle: () => void;
  onReshuffle: () => void;
  examRemainingSec: number;
  examSubmitted: boolean;
  examDurationSec: number;
  onChangeExamDuration: (minutes: number) => void;
  answeredCount: number;
  totalCount: number;
  retryWrongOnly: boolean;
  onExitRetryWrong: () => void;
  wrongCount: number;
  onResetCurrent: () => void;
  onSubmitExam: () => void;
}

const SUBJECT_OPTIONS: { value: SubjectFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'dia-li', label: 'Địa lí 8' },
  { value: 'lich-su', label: 'Lịch sử 8' },
];

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: 'all', label: 'Mọi dạng' },
  { value: 'mcq', label: 'Trắc nghiệm ABCD' },
  { value: 'true-false', label: 'Đúng – Sai' },
  { value: 'short-answer', label: 'Trả lời ngắn' },
  { value: 'essay', label: 'Tự luận' },
];

export function WorkspaceToolbar({
  subjectFilter,
  onSubjectChange,
  typeFilter,
  onTypeChange,
  studyMode,
  onModeChange,
  shuffleEnabled,
  onToggleShuffle,
  onReshuffle,
  examRemainingSec,
  examSubmitted,
  examDurationSec,
  onChangeExamDuration,
  answeredCount,
  totalCount,
  retryWrongOnly,
  onExitRetryWrong,
  wrongCount,
  onResetCurrent,
  onSubmitExam,
}: WorkspaceToolbarProps) {
  const pct = totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;
  const lowTime = studyMode === 'exam' && !examSubmitted && examRemainingSec <= 300;

  return (
    <section
      aria-label="Bộ lọc và chế độ luyện tập"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-[1240px] px-4 py-4 sm:px-6 space-y-3">
        {/* Title & progress row */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Đề cương cuối học kì I · 2026–2027
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
              {retryWrongOnly
                ? `Đang luyện lại ${totalCount} câu trả lời sai`
                : `Đã hoàn thành ${answeredCount}/${totalCount} câu (${pct}%)`}
              {wrongCount > 0 && !retryWrongOnly && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="text-red-700 font-medium">{wrongCount} câu sai</span>
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {retryWrongOnly && (
              <button
                type="button"
                onClick={onExitRetryWrong}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                Quay lại đề đầy đủ
              </button>
            )}

            {studyMode === 'exam' && (
              <div className="flex items-center gap-2">
                <span
                  aria-live="polite"
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums whitespace-nowrap ${
                    lowTime
                      ? 'border-red-300 bg-red-50 text-red-700'
                      : 'border-slate-200 bg-slate-50 text-slate-800'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {examSubmitted ? 'Đã nộp' : formatDuration(examRemainingSec)}
                </span>
                {!examSubmitted && (
                  <label className="sr-only" htmlFor="exam-duration-select">
                    Thời gian làm bài
                  </label>
                )}
                {!examSubmitted && (
                  <select
                    id="exam-duration-select"
                    value={Math.round(examDurationSec / 60)}
                    onChange={(e) => onChangeExamDuration(Number(e.target.value))}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300"
                    title="Đổi thời gian làm bài"
                  >
                    <option value={15}>15 phút</option>
                    <option value={30}>30 phút</option>
                    <option value={45}>45 phút</option>
                    <option value={60}>60 phút</option>
                  </select>
                )}
                {!examSubmitted && (
                  <button
                    type="button"
                    onClick={onSubmitExam}
                    className="sm:hidden rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800 whitespace-nowrap"
                  >
                    Nộp bài
                  </button>
                )}
              </div>
            )}

            {/* Mode segmented control */}
            <div
              role="group"
              aria-label="Chế độ học"
              className="inline-flex items-center rounded-lg bg-slate-100 p-0.5"
            >
              <button
                type="button"
                onClick={() => onModeChange('learn')}
                aria-pressed={studyMode === 'learn'}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  studyMode === 'learn'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Học ngay
              </button>
              <button
                type="button"
                onClick={() => onModeChange('exam')}
                aria-pressed={studyMode === 'exam'}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  studyMode === 'exam'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Luyện thi
              </button>
            </div>
          </div>
        </div>

        {/* Filters row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {/* Subject segmented tabs */}
            <div
              role="tablist"
              aria-label="Chọn môn học"
              className="inline-flex items-center rounded-lg bg-slate-100 p-0.5"
            >
              {SUBJECT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={subjectFilter === opt.value}
                  onClick={() => onSubjectChange(opt.value)}
                  className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    subjectFilter === opt.value
                      ? 'bg-white text-teal-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Question type filter */}
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Lọc dạng câu hỏi">
              {TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={typeFilter === opt.value}
                  onClick={() => onTypeChange(opt.value)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    typeFilter === opt.value
                      ? 'bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-700/25'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Utility actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleShuffle}
              aria-pressed={shuffleEnabled}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                shuffleEnabled
                  ? 'border-teal-600/30 bg-teal-50 text-teal-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              {shuffleEnabled ? 'Đang trộn' : 'Trộn câu'}
            </button>

            {shuffleEnabled && (
              <button
                type="button"
                onClick={onReshuffle}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
              >
                Đổi thứ tự
              </button>
            )}

            <button
              type="button"
              onClick={onResetCurrent}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
              title="Làm lại các câu đang hiển thị"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Làm lại
            </button>
          </div>
        </div>

        {/* Hairline progress bar */}
        <div
          className="h-1 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Tiến độ hoàn thành"
        >
          <div
            className="h-full bg-teal-700 transition-transform duration-200 origin-left"
            style={{ transform: `scaleX(${totalCount > 0 ? answeredCount / totalCount : 0})` }}
          />
        </div>
      </div>
    </section>
  );
}
