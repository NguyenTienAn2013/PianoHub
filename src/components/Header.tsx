import type { AppView, StudyMode } from '../types';

interface HeaderProps {
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  studyMode: StudyMode;
  examSubmitted: boolean;
  reviewCount: number;
  onPrimaryAction: () => void;
}

export function Header({
  activeView,
  onChangeView,
  studyMode,
  examSubmitted,
  reviewCount,
  onPrimaryAction,
}: HeaderProps) {
  const isActiveExam = studyMode === 'exam' && !examSubmitted;

  const primaryLabel = isActiveExam
    ? 'Nộp bài'
    : activeView === 'practice'
      ? 'Bắt đầu thi'
      : 'Vào làm bài';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 px-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single wordmark */}
        <button
          type="button"
          onClick={() => onChangeView('practice')}
          className="font-display text-[15px] sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-teal-800 transition-colors"
        >
          Sử – Địa 8
        </button>

        {/* Zone 2: Clean single-line text navigation */}
        <nav aria-label="Điều hướng chính" className="flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => onChangeView('practice')}
            aria-current={activeView === 'practice' ? 'page' : undefined}
            className={`relative py-1.5 text-[12.5px] sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'practice'
                ? 'text-teal-800'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Luyện tập
            {activeView === 'practice' && (
              <span className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-teal-700" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onChangeView('review')}
            aria-current={activeView === 'review' ? 'page' : undefined}
            className={`relative py-1.5 text-[12.5px] sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'review'
                ? 'text-teal-800'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="hidden sm:inline">{reviewCount > 0 ? `Ôn tập (${reviewCount})` : 'Ôn tập'}</span>
            <span className="sm:hidden">Ôn tập</span>
            {activeView === 'review' && (
              <span className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-teal-700" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onChangeView('ai-exam')}
            aria-current={activeView === 'ai-exam' ? 'page' : undefined}
            className={`relative py-1.5 text-[12.5px] sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'ai-exam'
                ? 'text-teal-800'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            AI Tạo đề
            {activeView === 'ai-exam' && (
              <span className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-teal-700" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onChangeView('summary')}
            aria-current={activeView === 'summary' ? 'page' : undefined}
            className={`relative py-1.5 text-[12.5px] sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'summary'
                ? 'text-teal-800'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tóm tắt
            {activeView === 'summary' && (
              <span className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-teal-700" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Zone 3: 1 primary action (shown from sm+ so 390px mobile stays unclipped) */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
              isActiveExam
                ? 'bg-amber-700 text-white hover:bg-amber-800'
                : 'bg-teal-700 text-white hover:bg-teal-800'
            }`}
          >
            {primaryLabel}
          </button>
        </div>
      </div>
    </header>
  );
}
