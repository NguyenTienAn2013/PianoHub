import { Check, Grid2X2, Star, X } from 'lucide-react';
import { useState } from 'react';
import type { Question, QuestionAnswer, StudyMode } from '../types';
import { evaluateQuestion, isQuestionWrong } from '../utils/quizLogic';

interface QuestionNavigatorProps {
  questions: readonly Question[];
  currentIndex: number;
  answers: Record<string, QuestionAnswer>;
  starredIds: readonly string[];
  studyMode: StudyMode;
  examSubmitted: boolean;
  onSelectIndex: (index: number) => void;
}

export function QuestionNavigator({
  questions,
  currentIndex,
  answers,
  starredIds,
  studyMode,
  examSubmitted,
  onSelectIndex,
}: QuestionNavigatorProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const starSet = new Set(starredIds);
  const showGrading = studyMode === 'learn' || examSubmitted;

  const answeredCount = questions.filter((q) => evaluateQuestion(q, answers[q.id]).answered).length;
  const wrongCount = showGrading
    ? questions.filter((q) => isQuestionWrong(q, answers[q.id])).length
    : 0;
  const starredCount = questions.filter((q) => starSet.has(q.id)).length;

  const grid = (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Bảng điều hướng câu hỏi</h2>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {answeredCount}/{questions.length}
        </span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-slate-600">
        {showGrading ? (
          <>
            <span className="inline-flex items-center gap-1">
              <Check className="h-3 w-3 text-emerald-700" aria-hidden="true" />
              Đúng
            </span>
            <span className="inline-flex items-center gap-1">
              <X className="h-3 w-3 text-red-700" aria-hidden="true" />
              Sai ({wrongCount})
            </span>
          </>
        ) : (
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-xs bg-teal-700" aria-hidden="true" />
            Đã trả lời
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Star className="h-3 w-3 text-amber-600" fill="currentColor" aria-hidden="true" />
          Ôn lại ({starredCount})
        </span>
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 gap-1.5 max-h-[420px] overflow-y-auto p-1.5 -m-1.5">
        {questions.map((q, idx) => {
          const ev = evaluateQuestion(q, answers[q.id]);
          const wrong = isQuestionWrong(q, answers[q.id]);
          const starred = starSet.has(q.id);
          const isCurrent = idx === currentIndex;

          let toneClass = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
          let stateLabel = 'chưa làm';

          if (showGrading) {
            if (wrong) {
              toneClass = 'border-red-300 bg-red-50 text-red-800 hover:bg-red-100/70';
              stateLabel = 'trả lời sai';
            } else if (ev.answered && ev.isCorrect === true) {
              toneClass = 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100/70';
              stateLabel = 'trả lời đúng';
            } else if (ev.answered && ev.total === 0) {
              toneClass = 'border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100/70';
              stateLabel = 'đã ôn';
            } else if (ev.partiallyAnswered) {
              toneClass = 'border-slate-400 bg-slate-100 text-slate-800';
              stateLabel = 'đang làm dở';
            }
          } else if (ev.answered || ev.partiallyAnswered) {
            toneClass = 'border-teal-600 bg-teal-700 text-white hover:bg-teal-800';
            stateLabel = 'đã trả lời';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                onSelectIndex(idx);
                setMobileOpen(false);
              }}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Câu ${idx + 1} (${q.numberLabel}), ${stateLabel}${starred ? ', đã đánh dấu sao' : ''}`}
              className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors ${toneClass} ${
                isCurrent ? 'ring-2 ring-slate-900 ring-offset-1' : ''
              }`}
            >
              <span>{idx + 1}</span>
              {starred && (
                <Star
                  className="absolute right-0.5 top-0.5 h-2.5 w-2.5 text-amber-500"
                  fill="currentColor"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block lg:sticky lg:top-[76px] self-start rounded-xl border border-slate-200 bg-white p-5">
        {grid}
      </aside>

      {/* Mobile collapsible navigator */}
      <div className="lg:hidden rounded-xl border border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900"
        >
          <span className="inline-flex items-center gap-2">
            <Grid2X2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
            Bảng điều hướng ({answeredCount}/{questions.length})
          </span>
          <span className="text-xs font-medium text-teal-800">
            {mobileOpen ? 'Thu gọn' : 'Mở danh sách'}
          </span>
        </button>
        {mobileOpen && (
          <div className="border-t border-slate-200 p-4">
            {grid}
          </div>
        )}
      </div>
    </>
  );
}
