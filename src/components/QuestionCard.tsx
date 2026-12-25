import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Star,
  X,
} from 'lucide-react';
import type {
  McqQuestion,
  OptionKey,
  Question,
  QuestionAnswer,
  ShortAnswerQuestion,
  StudyMode,
  TrueFalseQuestion,
} from '../types';
import {
  checkShortAnswerSubItem,
  evaluateQuestion,
  getDisplayOptions,
  getSubjectDisplay,
} from '../utils/quizLogic';
import { DataTable } from './DataTable';

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
  answer?: QuestionAnswer;
  isStarred: boolean;
  studyMode: StudyMode;
  examSubmitted: boolean;
  shuffleEnabled: boolean;
  shuffleSeed: number;
  onSelectMcq: (key: OptionKey) => void;
  onSelectTf: (statementKey: string, value: boolean) => void;
  onChangeShortInput: (subKey: string, value: string) => void;
  onToggleShortRevealed: () => void;
  onToggleEssayRevealed: () => void;
  onToggleEssayReviewed: () => void;
  onToggleStar: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const DISPLAY_LETTERS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function QuestionCard({
  question,
  index,
  total,
  answer,
  isStarred,
  studyMode,
  examSubmitted,
  shuffleEnabled,
  shuffleSeed,
  onSelectMcq,
  onSelectTf,
  onChangeShortInput,
  onToggleShortRevealed,
  onToggleEssayRevealed,
  onToggleEssayReviewed,
  onToggleStar,
  onPrev,
  onNext,
}: QuestionCardProps) {
  const showFeedback = studyMode === 'learn' || examSubmitted;
  const evaluation = evaluateQuestion(question, answer);

  return (
    <article
      className="rounded-xl border border-slate-200 bg-white"
      data-testid="question-card"
    >
      {/* Card top header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-7">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-500">
          <span
            className={`font-semibold ${
              question.subject === 'dia-li' ? 'text-teal-800' : 'text-amber-800'
            }`}
          >
            {getSubjectDisplay(question.subject)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.sectionLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            {index + 1}/{total}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleStar}
          aria-pressed={isStarred}
          aria-label={isStarred ? 'Bỏ đánh dấu cần ôn lại' : 'Đánh dấu cần ôn lại'}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
            isStarred
              ? 'border-amber-300 bg-amber-50 text-amber-800'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <Star
            className="h-3.5 w-3.5"
            fill={isStarred ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          {isStarred ? 'Đã đánh dấu' : 'Cần ôn lại'}
        </button>
      </div>

      {/* Main question body */}
      <div className="px-5 py-6 sm:px-7 sm:py-7 space-y-6">
        <h2 className="font-display text-lg sm:text-[21px] font-semibold leading-snug text-slate-900 text-balance">
          <span className="mr-2 font-sans text-base font-bold text-slate-500">
            {question.numberLabel}.
          </span>
          {question.prompt}
        </h2>

        {question.type === 'mcq' && (
          <McqBody
            question={question}
            answer={answer}
            showFeedback={showFeedback}
            shuffleEnabled={shuffleEnabled}
            shuffleSeed={shuffleSeed}
            onSelect={onSelectMcq}
          />
        )}

        {question.type === 'true-false' && (
          <TrueFalseBody
            question={question}
            answer={answer}
            showFeedback={showFeedback}
            evaluationScore={evaluation.score}
            evaluationTotal={evaluation.total}
            onSelect={onSelectTf}
          />
        )}

        {question.type === 'short-answer' && (
          <ShortAnswerBody
            question={question}
            answer={answer}
            showFeedback={showFeedback}
            examSubmitted={examSubmitted}
            onChangeInput={onChangeShortInput}
            onToggleRevealed={onToggleShortRevealed}
          />
        )}

        {question.type === 'essay' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onToggleEssayRevealed}
                aria-expanded={Boolean(answer?.essayRevealed)}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
              >
                {answer?.essayRevealed ? (
                  <>
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    Ẩn đáp án mẫu
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    Hiện đáp án mẫu
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onToggleEssayReviewed}
                aria-pressed={Boolean(answer?.essayReviewed)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                  answer?.essayReviewed
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {answer?.essayReviewed ? 'Đã thuộc ý chính' : 'Đánh dấu đã ôn'}
              </button>
            </div>

            {(answer?.essayRevealed || examSubmitted) && (
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Đáp án gợi ý theo đề cương
                </p>
                {question.sections.map((section, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    {section.heading && (
                      <h3 className="text-sm font-semibold text-slate-900">
                        {section.heading}
                      </h3>
                    )}
                    <ul className="space-y-2 text-[15px] leading-relaxed text-slate-700">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 sm:px-7">
        <button
          type="button"
          onClick={onPrev}
          disabled={index === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Câu trước
        </button>

        <p className="hidden md:block text-xs text-slate-500">
          {question.type === 'mcq'
            ? 'Phím tắt: 1–4 chọn đáp án · Enter / → câu tiếp · S đánh dấu'
            : 'Phím tắt: ← / → chuyển câu · S đánh dấu cần ôn lại'}
        </p>

        <button
          type="button"
          onClick={onNext}
          disabled={index >= total - 1}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Câu tiếp
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function McqBody({
  question,
  answer,
  showFeedback,
  shuffleEnabled,
  shuffleSeed,
  onSelect,
}: {
  question: McqQuestion;
  answer?: QuestionAnswer;
  showFeedback: boolean;
  shuffleEnabled: boolean;
  shuffleSeed: number;
  onSelect: (key: OptionKey) => void;
}) {
  const options = getDisplayOptions(question.options, question.id, shuffleEnabled, shuffleSeed);
  const chosenKey = answer?.mcqChoice;
  const hasChosen = Boolean(chosenKey);
  const reveal = showFeedback && hasChosen;
  const isCorrect = chosenKey === question.correctKey;

  return (
    <div className="space-y-4">
      <div className="grid gap-2.5" role="group" aria-label="Các phương án trả lời">
        {options.map((opt, idx) => {
          const displayLetter = DISPLAY_LETTERS[idx] ?? opt.key;
          const isSelected = chosenKey === opt.key;
          const isRightOption = opt.key === question.correctKey;

          let containerClass =
            'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';
          let letterClass = 'bg-slate-100 text-slate-700';
          let stateNode = null;

          if (reveal) {
            if (isRightOption) {
              containerClass = 'border-emerald-400 bg-emerald-50/70 text-emerald-950';
              letterClass = 'bg-emerald-700 text-white';
              stateNode = (
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 shrink-0">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Đáp án đúng
                </span>
              );
            } else if (isSelected && !isRightOption) {
              containerClass = 'border-red-300 bg-red-50/70 text-red-950';
              letterClass = 'bg-red-700 text-white';
              stateNode = (
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-red-800 shrink-0">
                  <X className="h-4 w-4" aria-hidden="true" />
                  Bạn chọn
                </span>
              );
            } else {
              containerClass = 'border-slate-200 bg-white text-slate-500';
            }
          } else if (isSelected) {
            containerClass = 'border-teal-600 bg-teal-50/60 text-teal-950';
            letterClass = 'bg-teal-700 text-white';
          }

          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => onSelect(opt.key)}
              aria-pressed={isSelected}
              className={`flex min-h-[48px] w-full items-center gap-3.5 rounded-lg border px-4 py-3 text-left transition-colors ${containerClass}`}
            >
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${letterClass}`}
              >
                {displayLetter}
              </span>
              <span className="text-[15px] leading-snug">{opt.text}</span>
              {stateNode}
            </button>
          );
        })}
      </div>

      {reveal && (
        <div
          role="status"
          aria-live="polite"
          className={`flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-200 pt-4 text-sm ${
            isCorrect ? 'text-emerald-800' : 'text-red-800'
          }`}
        >
          <p className="font-semibold flex items-center gap-1.5">
            {isCorrect ? (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                Chính xác! Đáp án đúng là {question.correctKey}.
              </>
            ) : (
              <>
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                Chưa đúng. Đáp án đúng là {question.correctKey} (bạn đã chọn {chosenKey}).
              </>
            )}
          </p>
          {question.explanation && (
            <p className="text-slate-600 w-full text-sm leading-relaxed">
              {question.explanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function TrueFalseBody({
  question,
  answer,
  showFeedback,
  evaluationScore,
  evaluationTotal,
  onSelect,
}: {
  question: TrueFalseQuestion;
  answer?: QuestionAnswer;
  showFeedback: boolean;
  evaluationScore: number;
  evaluationTotal: number;
  onSelect: (statementKey: string, value: boolean) => void;
}) {
  const choices = answer?.tfChoices ?? {};
  const anyAnswered = Object.keys(choices).length > 0;

  return (
    <div className="space-y-6">
      {/* Reading passage or summary table */}
      {question.passage && (
        <div className="border-y border-slate-200 bg-slate-50/70 px-4 py-4 sm:px-5 space-y-2 rounded-lg">
          {question.passageTitle && (
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {question.passageTitle}
            </p>
          )}
          <div className="space-y-2 font-display text-[15px] leading-relaxed text-slate-800 whitespace-pre-line">
            {question.passage}
          </div>
          {question.passageCitation && (
            <p className="text-xs italic text-slate-500">{question.passageCitation}</p>
          )}
        </div>
      )}

      {question.summaryTable && (
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
          {question.passageTitle && (
            <p className="text-sm font-semibold text-slate-900">{question.passageTitle}</p>
          )}
          <div className="grid gap-4 md:grid-cols-3">
            {question.summaryTable.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h3 className="text-sm font-semibold text-teal-800 border-b border-slate-200 pb-1">
                  {sec.heading}
                </h3>
                <ul className="space-y-1.5 text-[13px] leading-relaxed text-slate-700">
                  {sec.items.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Score readout when learning or submitted */}
      {showFeedback && anyAnswered && (
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Kết quả từng ý độc lập:</span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            Đúng {evaluationScore}/{evaluationTotal} ý
          </span>
        </div>
      )}

      {/* Statements list */}
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {question.statements.map((stmt) => {
          const picked = choices[stmt.key];
          const hasPicked = typeof picked === 'boolean';
          const reveal = showFeedback && hasPicked;
          const isRight = hasPicked && picked === stmt.correct;

          return (
            <div key={stmt.key} className="py-4 space-y-2.5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <p className="text-[15px] leading-relaxed text-slate-800 flex-1">
                  <span className="mr-1.5 font-mono text-sm font-semibold text-slate-500">
                    {stmt.key})
                  </span>
                  {stmt.text}
                </p>

                <div
                  className="inline-flex shrink-0 items-center gap-1.5"
                  role="group"
                  aria-label={`Chọn Đúng hoặc Sai cho ý ${stmt.key}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(stmt.key, true)}
                    aria-pressed={picked === true}
                    className={`min-h-[40px] rounded-lg border px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      picked === true
                        ? reveal
                          ? stmt.correct
                            ? 'border-emerald-500 bg-emerald-700 text-white'
                            : 'border-red-500 bg-red-700 text-white'
                          : 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Đúng
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelect(stmt.key, false)}
                    aria-pressed={picked === false}
                    className={`min-h-[40px] rounded-lg border px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      picked === false
                        ? reveal
                          ? !stmt.correct
                            ? 'border-emerald-500 bg-emerald-700 text-white'
                            : 'border-red-500 bg-red-700 text-white'
                          : 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Sai
                  </button>
                </div>
              </div>

              {reveal && (
                <div
                  className={`flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs sm:text-sm ${
                    isRight ? 'text-emerald-800' : 'text-red-800'
                  }`}
                >
                  <span className="inline-flex items-center gap-1 font-semibold">
                    {isRight ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Chính xác ({stmt.correct ? 'Đúng' : 'Sai'})
                      </>
                    ) : (
                      <>
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        Chưa đúng · Đáp án chuẩn: {stmt.correct ? 'Đúng' : 'Sai'}
                      </>
                    )}
                  </span>
                  {stmt.note && (
                    <span className="text-slate-700">({stmt.note})</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ShortAnswerBody({
  question,
  answer,
  showFeedback,
  examSubmitted,
  onChangeInput,
  onToggleRevealed,
}: {
  question: ShortAnswerQuestion;
  answer?: QuestionAnswer;
  showFeedback: boolean;
  examSubmitted: boolean;
  onChangeInput: (subKey: string, value: string) => void;
  onToggleRevealed: () => void;
}) {
  const inputs = answer?.shortInputs ?? {};
  const revealed = Boolean(answer?.shortRevealed) || examSubmitted;

  return (
    <div className="space-y-6">
      <DataTable table={question.table} />

      <div className="space-y-4">
        {question.subItems.map((sub) => {
          const val = inputs[sub.key] ?? '';
          const hasVal = val.trim().length > 0;
          const isRight = hasVal && checkShortAnswerSubItem(sub, val);
          const showItemCheck = showFeedback && (hasVal || answer?.shortRevealed);

          return (
            <div
              key={sub.key}
              className="grid gap-2 sm:grid-cols-[1fr_220px] sm:items-center border-b border-slate-100 pb-4 last:border-b-0"
            >
              <div>
                <label
                  htmlFor={`${question.id}-${sub.key}`}
                  className="text-sm font-medium text-slate-800 block"
                >
                  {sub.label}
                </label>
                {showItemCheck && (
                  <p
                    className={`mt-1 text-xs flex items-center gap-1 ${
                      isRight ? 'text-emerald-800' : 'text-red-800'
                    }`}
                  >
                    {isRight ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Chính xác
                      </>
                    ) : hasVal ? (
                      <>
                        <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Chưa khớp · Gợi ý: {sub.expectedAnswers[0]}
                        {sub.unit ? ` ${sub.unit}` : ''}
                      </>
                    ) : null}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  id={`${question.id}-${sub.key}`}
                  type="text"
                  value={val}
                  onChange={(e) => onChangeInput(sub.key, e.target.value)}
                  placeholder={sub.placeholder}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700"
                />
                {sub.unit && !sub.unit.startsWith('(') && (
                  <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                    {sub.unit}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onToggleRevealed}
          aria-expanded={Boolean(answer?.shortRevealed)}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors"
        >
          {answer?.shortRevealed ? (
            <>
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
              Ẩn đáp án &amp; cách tính
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
              Hiện đáp án &amp; cách tính
            </>
          )}
        </button>
      </div>

      {(answer?.shortRevealed || revealed) && (
        <div className="border-t border-slate-200 pt-5 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Lời giải chi tiết
          </p>
          <ul className="space-y-2 text-[15px] leading-relaxed text-slate-800">
            {question.fullSolution.map((line, i) => (
              <li key={i} className="font-sans tabular-nums">
                {line}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
