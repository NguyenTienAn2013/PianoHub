import { RotateCcw } from 'lucide-react';
import type { SummaryStats } from '../types';

interface ExamResultPanelProps {
  stats: SummaryStats;
  onRetryWrong: () => void;
  onRetryAll: () => void;
  onBackToReview: () => void;
}

export function ExamResultPanel({
  stats,
  onRetryWrong,
  onRetryAll,
  onBackToReview,
}: ExamResultPanelProps) {
  const score10 =
    stats.totalPoints > 0
      ? ((stats.earnedPoints / stats.totalPoints) * 10).toFixed(1).replace('.', ',')
      : '0,0';

  return (
    <section
      aria-label="Kết quả bài luyện thi"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
            Đã nộp bài luyện thi
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Điểm quy đổi: <span className="font-mono tabular-nums">{score10} / 10</span>
          </h2>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            Đạt {stats.earnedPoints}/{stats.totalPoints} ý tính điểm ({stats.accuracyPercent}%) ·{' '}
            {stats.wrongQuestions} câu có ý chưa đúng
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {stats.wrongQuestions > 0 && (
            <button
              type="button"
              onClick={onRetryWrong}
              className="rounded-lg bg-amber-700 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-800 transition-colors"
            >
              Chỉ làm lại các câu sai ({stats.wrongQuestions})
            </button>
          )}
          <button
            type="button"
            onClick={onRetryAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Làm lại
          </button>
          <button
            type="button"
            onClick={onBackToReview}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Mở mục Ôn tập
          </button>
        </div>
      </div>

      {/* Breakdown by subject */}
      <div className="grid gap-4 sm:grid-cols-2">
        {(['dia-li', 'lich-su'] as const).map((subj) => {
          const s = stats.bySubject[subj];
          if (s.total === 0) return null;
          const pct = s.totalPoints > 0 ? Math.round((s.earnedPoints / s.totalPoints) * 100) : 0;
          return (
            <div key={subj} className="space-y-2 border-b border-slate-100 pb-3 sm:border-b-0 sm:pb-0">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  {subj === 'dia-li' ? 'Địa lí 8' : 'Lịch sử 8'}
                </h3>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  {s.earnedPoints}/{s.totalPoints} ý ({pct}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full transition-transform duration-300 origin-left ${
                    subj === 'dia-li' ? 'bg-teal-700' : 'bg-amber-700'
                  }`}
                  style={{ transform: `scaleX(${s.totalPoints > 0 ? s.earnedPoints / s.totalPoints : 0})` }}
                />
              </div>
              <p className="text-xs text-slate-500 tabular-nums">
                {s.correct} câu đúng hoàn toàn · {s.wrong} câu sai · {s.total} câu trong phạm vi
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
