import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, RotateCw, Search, Star, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  Question,
  QuestionAnswer,
  SubjectFilter,
  TypeFilter,
} from '../types';
import {
  buildFlashcards,
  buildReviewQueue,
  filterQuestions,
  getSubjectDisplay,
  getTypeDisplay,
  isQuestionWrong,
} from '../utils/quizLogic';
import { DataTable } from './DataTable';

interface ReviewViewProps {
  questions: readonly Question[];
  answers: Record<string, QuestionAnswer>;
  starredIds: readonly string[];
  onToggleStar: (questionId: string) => void;
  onJumpToQuestion: (questionId: string) => void;
  onPracticeWrongOnly: () => void;
  onResetWrongQuestion: (questionId: string) => void;
  onAskEzSu: (contextText: string) => void;
}

type ReviewTab = 'all-answers' | 'queue' | 'flashcards';

export function ReviewView({
  questions,
  answers,
  starredIds,
  onToggleStar,
  onJumpToQuestion,
  onPracticeWrongOnly,
  onResetWrongQuestion,
  onAskEzSu,
}: ReviewViewProps) {
  // Default to full question bank WITH answers so students can study every question directly
  const [tab, setTab] = useState<ReviewTab>('all-answers');

  // Full bank filters
  const [bankSubject, setBankSubject] = useState<SubjectFilter>('all');
  const [bankType, setBankType] = useState<TypeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAnswers, setShowAnswers] = useState(true);

  // Wrong/starred queue filter
  const [queueFilter, setQueueFilter] = useState<'all' | 'wrong' | 'starred'>('all');

  // Flashcard state
  const [fcSubject, setFcSubject] = useState<SubjectFilter>('all');
  const [fcType, setFcType] = useState<TypeFilter>('essay');
  const [fcIndex, setFcIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const reviewQueue = useMemo(
    () => buildReviewQueue(questions, answers, starredIds),
    [questions, answers, starredIds]
  );

  const bankQuestions = useMemo(() => {
    const base = filterQuestions(questions, bankSubject, bankType);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter((item) => {
      if (item.prompt.toLowerCase().includes(q)) return true;
      if (item.numberLabel.toLowerCase().includes(q)) return true;
      if (item.sectionLabel.toLowerCase().includes(q)) return true;
      if (item.type === 'mcq' && item.options.some((o) => o.text.toLowerCase().includes(q))) return true;
      if (item.type === 'true-false') {
        if (item.passage?.toLowerCase().includes(q)) return true;
        if (item.statements.some((s) => s.text.toLowerCase().includes(q) || s.note?.toLowerCase().includes(q))) return true;
      }
      if (item.type === 'essay' && item.sections.some((sec) => sec.bullets.some((b) => b.toLowerCase().includes(q)))) {
        return true;
      }
      return false;
    });
  }, [questions, bankSubject, bankType, searchQuery]);

  const displayedIds = useMemo(() => {
    if (queueFilter === 'wrong') return reviewQueue.wrongIds;
    if (queueFilter === 'starred') return reviewQueue.starredIds;
    return reviewQueue.combinedIds;
  }, [queueFilter, reviewQueue]);

  const displayedQuestions = useMemo(
    () => displayedIds.map((id) => questions.find((q) => q.id === id)).filter((q): q is Question => Boolean(q)),
    [displayedIds, questions]
  );

  const flashcards = useMemo(
    () => buildFlashcards(questions, fcSubject, fcType),
    [questions, fcSubject, fcType]
  );

  const safeFcIndex = flashcards.length > 0 ? Math.min(fcIndex, flashcards.length - 1) : 0;
  const currentCard = flashcards[safeFcIndex];

  useEffect(() => {
    setFcIndex(0);
    setIsFlipped(false);
  }, [fcSubject, fcType]);

  // Keyboard shortcuts inside Flashcards tab
  useEffect(() => {
    if (tab !== 'flashcards' || flashcards.length === 0) return;

    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((v) => !v);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsFlipped(false);
        setFcIndex((i) => Math.min(flashcards.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsFlipped(false);
        setFcIndex((i) => Math.max(0, i - 1));
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [tab, flashcards.length]);

  const starSet = new Set(starredIds);

  return (
    <div className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Header & sub-navigation */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Ôn tập đề cương kèm đáp án
          </h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {questions.length} câu hỏi chuẩn có sẵn đáp án &amp; giải thích · {reviewQueue.wrongIds.length} câu sai · {reviewQueue.starredIds.length} câu gắn sao
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Chế độ ôn tập"
          className="flex flex-wrap items-center rounded-lg bg-slate-200/70 p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'all-answers'}
            onClick={() => setTab('all-answers')}
            className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              tab === 'all-answers' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tất cả kèm đáp án
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'queue'}
            onClick={() => setTab('queue')}
            className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              tab === 'queue' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Câu sai &amp; gắn sao ({reviewQueue.combinedIds.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'flashcards'}
            onClick={() => setTab('flashcards')}
            className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              tab === 'flashcards' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Thẻ ghi nhớ
          </button>
        </div>
      </div>

      {/* Tab 1: ALL Questions with Answers directly visible */}
      {tab === 'all-answers' && (
        <div className="space-y-5">
          {/* Filters + Search + Hide/Show answers toggle */}
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center rounded-lg bg-slate-100 p-0.5" role="group" aria-label="Chọn môn ôn tập">
                  {(
                    [
                      { id: 'all', label: 'Tất cả' },
                      { id: 'dia-li', label: 'Địa lí 8' },
                      { id: 'lich-su', label: 'Lịch sử 8' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBankSubject(item.id)}
                      aria-pressed={bankSubject === item.id}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        bankSubject === item.id ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Chọn dạng câu ôn tập">
                  {(
                    [
                      { id: 'all', label: 'Mọi dạng' },
                      { id: 'mcq', label: 'ABCD' },
                      { id: 'true-false', label: 'Đúng – Sai' },
                      { id: 'short-answer', label: 'Trả lời ngắn' },
                      { id: 'essay', label: 'Tự luận' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBankType(item.id)}
                      aria-pressed={bankType === item.id}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        bankType === item.id
                          ? 'bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-700/25'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAnswers((v) => !v)}
                aria-pressed={!showAnswers}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap transition-colors"
              >
                {showAnswers ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    Ẩn đáp án để tự nhẩm
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Hiện tất cả đáp án
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <label htmlFor="review-search" className="sr-only">Tìm kiếm câu hỏi trong đề cương</label>
                <input
                  id="review-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm nhanh theo từ khóa (vd: gió Lào, Tây Sơn, Phố Hiến, Sông Hồng...)"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:bg-white"
                />
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                Hiển thị {bankQuestions.length} câu
              </span>
            </div>
          </div>

          {bankQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-600">
              Không tìm thấy câu hỏi nào khớp với bộ lọc hoặc từ khóa tìm kiếm.
            </div>
          ) : (
            <div className="space-y-4">
              {bankQuestions.map((q) => {
                const starred = starSet.has(q.id);
                const subjectText = getSubjectDisplay(q.subject);
                const typeText = getTypeDisplay(q.type);
                const uniqueLabel = `${subjectText} ${q.numberLabel} (${typeText})`;

                return (
                  <article
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0 flex-1">
                        <p className="text-xs text-slate-500">
                          <span className={q.subject === 'dia-li' ? 'font-semibold text-teal-800' : 'font-semibold text-amber-800'}>
                            {subjectText}
                          </span>
                          <span aria-hidden="true"> · </span>
                          <span>{q.sectionLabel}</span>
                        </p>
                        <h2 className="font-display text-base sm:text-lg font-semibold leading-snug text-slate-900">
                          <span className="mr-1.5 font-sans text-sm font-bold text-slate-500">
                            {q.numberLabel}.
                          </span>
                          {q.prompt}
                        </h2>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleStar(q.id)}
                          aria-pressed={starred}
                          aria-label={starred ? `Bỏ gắn sao ${uniqueLabel}` : `Gắn sao ${uniqueLabel}`}
                          className={`rounded-lg border p-2 transition-colors ${
                            starred
                              ? 'border-amber-300 bg-amber-50 text-amber-700'
                              : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                          }`}
                          title="Đánh dấu cần ôn lại"
                        >
                          <Star className="h-3.5 w-3.5" fill={starred ? 'currentColor' : 'none'} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onAskEzSu(`${uniqueLabel}: ${q.prompt}`)}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-teal-800 hover:bg-teal-50 whitespace-nowrap transition-colors"
                        >
                          Hỏi EZ Sử
                        </button>
                      </div>
                    </div>

                    {/* MCQ Answer view */}
                    {q.type === 'mcq' && (
                      <div className="space-y-2">
                        <div className="grid gap-1.5 sm:grid-cols-2">
                          {q.options.map((opt) => {
                            const isRight = opt.key === q.correctKey;
                            const highlight = showAnswers && isRight;
                            return (
                              <div
                                key={opt.key}
                                className={`flex items-baseline gap-2 rounded-lg border px-3 py-2 text-sm ${
                                  highlight
                                    ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 font-semibold'
                                    : 'border-slate-100 bg-slate-50/50 text-slate-700'
                                }`}
                              >
                                <span className={`font-mono text-xs font-bold shrink-0 ${highlight ? 'text-emerald-800' : 'text-slate-500'}`}>
                                  {opt.key}.
                                </span>
                                <span className="flex-1">{opt.text}</span>
                                {highlight && <Check className="h-3.5 w-3.5 text-emerald-700 shrink-0 self-center" aria-hidden="true" />}
                              </div>
                            );
                          })}
                        </div>
                        {showAnswers && (
                          <p className="text-xs sm:text-sm text-emerald-800 font-medium pt-1">
                            Đáp án đúng: {q.correctKey}
                            {q.explanation && <span className="font-normal text-slate-600"> — {q.explanation}</span>}
                          </p>
                        )}
                      </div>
                    )}

                    {/* True/False Answer view */}
                    {q.type === 'true-false' && (
                      <div className="space-y-3">
                        {q.passage && (
                          <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700 whitespace-pre-line font-display">
                            {q.passageTitle && <p className="font-sans text-xs font-semibold text-slate-500 mb-1">{q.passageTitle}</p>}
                            {q.passage}
                          </div>
                        )}
                        <div className="divide-y divide-slate-100 border-t border-slate-100">
                          {q.statements.map((stmt) => (
                            <div key={stmt.key} className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between">
                              <p className="text-sm text-slate-800 flex-1">
                                <span className="mr-1.5 font-mono text-xs font-semibold text-slate-500">{stmt.key})</span>
                                {stmt.text}
                                {showAnswers && stmt.note && (
                                  <span className="ml-1.5 text-xs text-slate-600">({stmt.note})</span>
                                )}
                              </p>
                              {showAnswers && (
                                <span
                                  className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 whitespace-nowrap ${
                                    stmt.correct ? 'text-emerald-800' : 'text-red-800'
                                  }`}
                                >
                                  {stmt.correct ? (
                                    <>
                                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                      Đúng
                                    </>
                                  ) : (
                                    <>
                                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                                      Sai
                                    </>
                                  )}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Short Answer view */}
                    {q.type === 'short-answer' && (
                      <div className="space-y-4">
                        <DataTable table={q.table} />
                        {showAnswers && (
                          <div className="border-t border-slate-200 pt-3 space-y-1.5">
                            <p className="text-xs font-semibold text-teal-800">Lời giải chi tiết:</p>
                            {q.fullSolution.map((line, i) => (
                              <p key={i} className="text-sm leading-relaxed text-slate-800 tabular-nums">
                                {line}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Essay Answer view */}
                    {q.type === 'essay' && showAnswers && (
                      <div className="border-t border-slate-200 pt-3.5 space-y-3">
                        <p className="text-xs font-semibold text-teal-800">Đáp án gợi ý:</p>
                        {q.sections.map((sec, sIdx) => (
                          <div key={sIdx} className="space-y-1.5">
                            {sec.heading && <p className="text-sm font-semibold text-slate-900">{sec.heading}</p>}
                            <ul className="space-y-1.5 text-sm leading-relaxed text-slate-700">
                              {sec.bullets.map((b, bIdx) => (
                                <li key={bIdx} className="flex gap-2">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" aria-hidden="true" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Wrong & Starred Queue */}
      {tab === 'queue' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1" role="group" aria-label="Lọc danh sách ôn tập">
              {(
                [
                  { id: 'all', label: `Tất cả (${reviewQueue.combinedIds.length})` },
                  { id: 'wrong', label: `Câu sai (${reviewQueue.wrongIds.length})` },
                  { id: 'starred', label: `Gắn sao (${reviewQueue.starredIds.length})` },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setQueueFilter(item.id)}
                  aria-pressed={queueFilter === item.id}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    queueFilter === item.id
                      ? 'bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-700/25'
                      : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {reviewQueue.wrongIds.length > 0 && (
              <button
                type="button"
                onClick={onPracticeWrongOnly}
                className="rounded-lg bg-amber-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-amber-800 whitespace-nowrap transition-colors"
              >
                Chỉ làm lại các câu sai ({reviewQueue.wrongIds.length})
              </button>
            )}
          </div>

          {displayedQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center space-y-2">
              <p className="font-display text-lg font-semibold text-slate-900">
                Chưa có câu nào trong danh sách này
              </p>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Khi bạn làm sai câu hỏi hoặc nhấn nút “Cần ôn lại” ở từng câu, ứng dụng sẽ tự động gom lại tại đây để bạn luyện nhanh. Bạn cũng có thể chuyển sang tab “Tất cả kèm đáp án” để học từng câu ngay.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {displayedQuestions.map((q) => {
                const wrong = isQuestionWrong(q, answers[q.id]);
                const starred = starSet.has(q.id);
                const subjectText = getSubjectDisplay(q.subject);
                const typeText = getTypeDisplay(q.type);
                const uniqueLabel = `${subjectText} ${q.numberLabel} (${typeText})`;
                const previewText =
                  q.type === 'true-false' && (q.passageTitle || q.passage)
                    ? q.passageTitle
                      ? `${q.passageTitle}${q.passage ? ` — ${q.passage.slice(0, 120)}…` : ''}`
                      : `${q.passage?.slice(0, 140)}…`
                    : q.prompt;

                return (
                  <div
                    key={q.id}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs text-slate-500">
                        <span className={q.subject === 'dia-li' ? 'font-semibold text-teal-800' : 'font-semibold text-amber-800'}>
                          {subjectText}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{q.numberLabel} ({typeText})</span>
                        {wrong && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-medium text-red-700">Trả lời sai</span>
                          </>
                        )}
                        {starred && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-medium text-amber-700">Đã gắn sao</span>
                          </>
                        )}
                      </p>
                      <p className="text-[15px] font-medium text-slate-900 line-clamp-2">
                        {previewText}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleStar(q.id)}
                        aria-label={starred ? `Bỏ gắn sao ${uniqueLabel}` : `Gắn sao ${uniqueLabel}`}
                        className={`rounded-lg border p-2 transition-colors ${
                          starred
                            ? 'border-amber-300 bg-amber-50 text-amber-700'
                            : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        <Star className="h-4 w-4" fill={starred ? 'currentColor' : 'none'} aria-hidden="true" />
                      </button>

                      {wrong && (
                        <button
                          type="button"
                          onClick={() => onResetWrongQuestion(q.id)}
                          aria-label={`Xóa lượt làm sai ${uniqueLabel}`}
                          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors"
                          title="Xóa đáp án để làm lại"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onJumpToQuestion(q.id)}
                        aria-label={`Mở ${uniqueLabel}`}
                        className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap transition-colors"
                      >
                        Mở câu hỏi
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Flashcards */}
      {tab === 'flashcards' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-lg bg-slate-200/70 p-0.5" role="group" aria-label="Chọn môn thẻ ghi nhớ">
                {(
                  [
                    { id: 'all', label: 'Tất cả môn' },
                    { id: 'dia-li', label: 'Địa lí 8' },
                    { id: 'lich-su', label: 'Lịch sử 8' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFcSubject(item.id)}
                    aria-pressed={fcSubject === item.id}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      fcSubject === item.id ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Chọn dạng thẻ ghi nhớ">
                {(
                  [
                    { id: 'essay', label: 'Tự luận' },
                    { id: 'true-false', label: 'Đúng – Sai' },
                    { id: 'short-answer', label: 'Trả lời ngắn' },
                    { id: 'mcq', label: 'ABCD' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFcType(item.id)}
                    aria-pressed={fcType === item.id}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      fcType === item.id
                        ? 'bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-700/25'
                        : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <span className="font-mono text-xs text-slate-600 tabular-nums">
              Thẻ {flashcards.length > 0 ? safeFcIndex + 1 : 0} / {flashcards.length}
            </span>
          </div>

          {currentCard ? (
            <div className="space-y-4">
              <div className="flashcard-scene">
                <button
                  type="button"
                  onClick={() => setIsFlipped((v) => !v)}
                  aria-label={isFlipped ? 'Lật về mặt trước thẻ ghi nhớ' : 'Lật xem đáp án mặt sau'}
                  className="block w-full text-left"
                >
                  <div className={`flashcard-inner min-h-[320px] sm:min-h-[360px] w-full ${isFlipped ? 'is-flipped' : ''}`}>
                    <div className="flashcard-face absolute inset-0 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-9">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>
                          <span className={currentCard.subject === 'dia-li' ? 'font-semibold text-teal-800' : 'font-semibold text-amber-800'}>
                            {getSubjectDisplay(currentCard.subject)}
                          </span>
                          <span aria-hidden="true"> · </span>
                          {currentCard.categoryLabel}
                        </span>
                        <span>Mặt trước · Câu hỏi</span>
                      </div>

                      <div className="my-auto py-6 space-y-3">
                        <p className="font-display text-lg sm:text-2xl font-semibold leading-snug text-slate-900 text-balance">
                          {currentCard.front}
                        </p>
                        {currentCard.frontSub && (
                          <p className="text-sm text-slate-500">{currentCard.frontSub}</p>
                        )}
                      </div>

                      <p className="text-xs font-medium text-teal-800 inline-flex items-center gap-1.5">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        Nhấn vào thẻ hoặc phím Space để lật xem đáp án
                      </p>
                    </div>

                    <div className="flashcard-face flashcard-back absolute inset-0 flex flex-col justify-between rounded-xl border border-teal-200 bg-teal-50/40 p-6 sm:p-9 overflow-y-auto">
                      <div className="flex items-center justify-between text-xs text-teal-900/70">
                        <span className="font-semibold">{getSubjectDisplay(currentCard.subject)} · Đáp án</span>
                        <span>Mặt sau</span>
                      </div>

                      <div className="my-auto py-4 space-y-3">
                        <p className="whitespace-pre-line text-[15px] sm:text-base leading-relaxed font-medium text-slate-900">
                          {currentCard.back}
                        </p>
                        {currentCard.backNote && (
                          <p className="text-sm text-slate-700 border-t border-teal-200/80 pt-3">
                            Ghi chú: {currentCard.backNote}
                          </p>
                        )}
                      </div>

                      <p className="text-xs font-medium text-teal-800 inline-flex items-center gap-1.5">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        Nhấn để quay lại mặt câu hỏi
                      </p>
                    </div>
                  </div>
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setFcIndex((i) => Math.max(0, i - 1));
                  }}
                  disabled={safeFcIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Thẻ trước
                </button>

                <button
                  type="button"
                  onClick={() => setIsFlipped((v) => !v)}
                  className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
                >
                  {isFlipped ? 'Xem câu hỏi' : 'Lật xem đáp án'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setFcIndex((i) => Math.min(flashcards.length - 1, i + 1));
                  }}
                  disabled={safeFcIndex >= flashcards.length - 1}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Thẻ tiếp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
              <p className="text-sm text-slate-600">Không có thẻ ghi nhớ nào khớp với bộ lọc hiện tại.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
