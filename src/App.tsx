import { useEffect, useMemo, useState } from 'react';
import { AiExamView } from './components/AiExamView';
import { ExamResultPanel } from './components/ExamResultPanel';
import { EzSuChat } from './components/EzSuChat';
import { Header } from './components/Header';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ReviewView } from './components/ReviewView';
import { SummaryView } from './components/SummaryView';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { ALL_QUESTIONS } from './data/questions';
import { useStudyStore } from './hooks/useStudyStore';
import type {
  AppView,
  McqQuestion,
  SubjectFilter,
  TypeFilter,
} from './types';
import {
  buildReviewQueue,
  computeSummaryStats,
  filterQuestions,
  getDisplayOptions,
  orderQuestions,
} from './utils/quizLogic';

export default function App() {
  const {
    progress,
    shuffleSeed,
    setMcqChoice,
    setTfChoice,
    setShortInput,
    toggleShortRevealed,
    toggleEssayRevealed,
    toggleEssayReviewed,
    toggleStar,
    setStudyMode,
    setExamDurationMinutes,
    submitExam,
    toggleShuffle,
    reshuffle,
    resetAllAnswers,
    resetSpecificAnswers,
  } = useStudyStore();

  const [activeView, setActiveView] = useState<AppView>('practice');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [retryWrongIds, setRetryWrongIds] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatPrefill, setChatPrefill] = useState<string | null>(null);

  const reviewQueue = useMemo(
    () => buildReviewQueue(ALL_QUESTIONS, progress.answers, progress.starredIds),
    [progress.answers, progress.starredIds]
  );

  const filteredQuestions = useMemo(() => {
    const base = filterQuestions(ALL_QUESTIONS, subjectFilter, typeFilter, retryWrongIds);
    return orderQuestions(base, progress.shuffleEnabled, shuffleSeed);
  }, [subjectFilter, typeFilter, retryWrongIds, progress.shuffleEnabled, shuffleSeed]);

  const safeIndex = filteredQuestions.length > 0 ? Math.min(currentIndex, filteredQuestions.length - 1) : 0;
  const activeQuestion = filteredQuestions[safeIndex];

  const activeStats = useMemo(
    () => computeSummaryStats(filteredQuestions, progress.answers),
    [filteredQuestions, progress.answers]
  );

  // Clamp index when filters change
  useEffect(() => {
    setCurrentIndex(0);
  }, [subjectFilter, typeFilter, retryWrongIds]);

  // Global keyboard shortcuts for Practice view
  useEffect(() => {
    if (activeView !== 'practice' || !activeQuestion) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      if (e.key === 'ArrowRight' || (e.key === 'Enter' && target?.tagName !== 'BUTTON')) {
        if (safeIndex < filteredQuestions.length - 1) {
          e.preventDefault();
          setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1));
        }
        return;
      }

      if (e.key === 'ArrowLeft') {
        if (safeIndex > 0) {
          e.preventDefault();
          setCurrentIndex((i) => Math.max(0, i - 1));
        }
        return;
      }

      if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        toggleStar(activeQuestion.id);
        return;
      }

      if (activeQuestion.type === 'mcq' && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opts = getDisplayOptions(
          (activeQuestion as McqQuestion).options,
          activeQuestion.id,
          progress.shuffleEnabled,
          shuffleSeed
        );
        if (opts[idx]) {
          e.preventDefault();
          setMcqChoice(activeQuestion.id, opts[idx].key);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeView,
    activeQuestion,
    safeIndex,
    filteredQuestions.length,
    progress.shuffleEnabled,
    shuffleSeed,
    setMcqChoice,
    toggleStar,
  ]);

  const handlePrimaryHeaderAction = () => {
    if (progress.studyMode === 'exam' && !progress.examSubmitted) {
      setActiveView('practice');
      submitExam();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (activeView === 'practice') {
      setStudyMode('exam');
    } else {
      setActiveView('practice');
    }
  };

  const handlePracticeWrongOnly = () => {
    const ids = reviewQueue.wrongIds;
    if (ids.length === 0) return;
    setSubjectFilter('all');
    setTypeFilter('all');
    setRetryWrongIds(ids);
    resetSpecificAnswers(ids);
    setStudyMode('learn');
    setActiveView('practice');
    setCurrentIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (questionId: string) => {
    setRetryWrongIds(null);
    setSubjectFilter('all');
    setTypeFilter('all');
    setActiveView('practice');
    const ordered = orderQuestions(ALL_QUESTIONS, progress.shuffleEnabled, shuffleSeed);
    const idx = ordered.findIndex((q) => q.id === questionId);
    if (idx >= 0) {
      setCurrentIndex(idx);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetCurrent = () => {
    if (retryWrongIds) {
      resetSpecificAnswers(retryWrongIds);
    } else if (subjectFilter === 'all' && typeFilter === 'all') {
      resetAllAnswers(true);
    } else {
      resetSpecificAnswers(filteredQuestions.map((q) => q.id));
    }
    setCurrentIndex(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-slate-900">
      <Header
        activeView={activeView}
        onChangeView={setActiveView}
        studyMode={progress.studyMode}
        examSubmitted={progress.examSubmitted}
        reviewCount={reviewQueue.combinedIds.length}
        onPrimaryAction={handlePrimaryHeaderAction}
      />

      <main className="flex-1">
        {activeView === 'practice' && (
          <>
            <WorkspaceToolbar
              subjectFilter={subjectFilter}
              onSubjectChange={(v) => {
                setRetryWrongIds(null);
                setSubjectFilter(v);
              }}
              typeFilter={typeFilter}
              onTypeChange={(v) => {
                setRetryWrongIds(null);
                setTypeFilter(v);
              }}
              studyMode={progress.studyMode}
              onModeChange={setStudyMode}
              shuffleEnabled={progress.shuffleEnabled}
              onToggleShuffle={toggleShuffle}
              onReshuffle={reshuffle}
              examRemainingSec={progress.examRemainingSec}
              examSubmitted={progress.examSubmitted}
              examDurationSec={progress.examDurationSec}
              onChangeExamDuration={setExamDurationMinutes}
              answeredCount={activeStats.answeredQuestions}
              totalCount={filteredQuestions.length}
              retryWrongOnly={Boolean(retryWrongIds)}
              onExitRetryWrong={() => setRetryWrongIds(null)}
              wrongCount={activeStats.wrongQuestions}
              onResetCurrent={handleResetCurrent}
              onSubmitExam={() => {
                submitExam();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 sm:py-8 space-y-6">
              {progress.studyMode === 'exam' && progress.examSubmitted && (
                <ExamResultPanel
                  stats={activeStats}
                  onRetryWrong={handlePracticeWrongOnly}
                  onRetryAll={() => {
                    handleResetCurrent();
                    setStudyMode('exam');
                  }}
                  onBackToReview={() => setActiveView('review')}
                />
              )}

              {activeQuestion ? (
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] items-start">
                  <div className="space-y-4">
                    <QuestionCard
                      question={activeQuestion}
                      index={safeIndex}
                      total={filteredQuestions.length}
                      answer={progress.answers[activeQuestion.id]}
                      isStarred={progress.starredIds.includes(activeQuestion.id)}
                      studyMode={progress.studyMode}
                      examSubmitted={progress.examSubmitted}
                      shuffleEnabled={progress.shuffleEnabled}
                      shuffleSeed={shuffleSeed}
                      onSelectMcq={(key) => setMcqChoice(activeQuestion.id, key)}
                      onSelectTf={(stmtKey, val) => setTfChoice(activeQuestion.id, stmtKey, val)}
                      onChangeShortInput={(subKey, val) => setShortInput(activeQuestion.id, subKey, val)}
                      onToggleShortRevealed={() => toggleShortRevealed(activeQuestion.id)}
                      onToggleEssayRevealed={() => toggleEssayRevealed(activeQuestion.id)}
                      onToggleEssayReviewed={() => toggleEssayReviewed(activeQuestion.id)}
                      onToggleStar={() => toggleStar(activeQuestion.id)}
                      onPrev={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                      onNext={() => setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))}
                    />
                  </div>

                  <QuestionNavigator
                    questions={filteredQuestions}
                    currentIndex={safeIndex}
                    answers={progress.answers}
                    starredIds={progress.starredIds}
                    studyMode={progress.studyMode}
                    examSubmitted={progress.examSubmitted}
                    onSelectIndex={setCurrentIndex}
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center space-y-3">
                  <p className="font-display text-lg font-semibold text-slate-900">
                    Không có câu hỏi nào phù hợp bộ lọc này
                  </p>
                  <p className="text-sm text-slate-500">
                    Môn Lịch sử 8 không có phần Trả lời ngắn. Hãy chọn dạng câu hỏi khác hoặc chuyển sang Tất cả.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubjectFilter('all');
                      setTypeFilter('all');
                      setRetryWrongIds(null);
                    }}
                    className="mt-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
                  >
                    Hiển thị tất cả câu hỏi
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {activeView === 'review' && (
          <ReviewView
            questions={ALL_QUESTIONS}
            answers={progress.answers}
            starredIds={progress.starredIds}
            onToggleStar={toggleStar}
            onJumpToQuestion={handleJumpToQuestion}
            onPracticeWrongOnly={handlePracticeWrongOnly}
            onResetWrongQuestion={(id) => resetSpecificAnswers([id])}
            onAskEzSu={(ctx) => {
              setChatPrefill(ctx);
              setChatOpen(true);
            }}
          />
        )}

        {activeView === 'ai-exam' && <AiExamView />}

        {activeView === 'summary' && <SummaryView />}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-auto">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-6 text-xs text-slate-500">
          <span>Đề cương ôn tập cuối học kì I · Lịch sử &amp; Địa lí 8 (2026–2027)</span>
          <span>Tiến độ được tự động lưu trên trình duyệt này</span>
        </div>
      </footer>

      <EzSuChat
        open={chatOpen}
        onOpenChange={setChatOpen}
        prefillContext={chatPrefill}
        onClearPrefill={() => setChatPrefill(null)}
        activeQuestionContext={
          activeView === 'practice' && activeQuestion
            ? `${activeQuestion.sectionLabel} · ${activeQuestion.numberLabel}: ${activeQuestion.prompt}`
            : undefined
        }
      />
    </div>
  );
}
