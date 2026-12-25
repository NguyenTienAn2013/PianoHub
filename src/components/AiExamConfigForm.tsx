import { FilePlus2, Loader2 } from 'lucide-react';
import type { ExamConfig } from '../types/exam';
import { computeExamPointPlan, formatScoreVi } from '../utils/examUtils';

interface AiExamConfigFormProps {
  config: ExamConfig;
  onChange: (next: ExamConfig) => void;
  generating: boolean;
  error: string | null;
  onGenerate: () => void;
}

export function AiExamConfigForm({
  config,
  onChange,
  generating,
  error,
  onGenerate,
}: AiExamConfigFormProps) {
  const plan = computeExamPointPlan(config.mcqCount);

  return (
    <section className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5">
      <div className="space-y-1 border-b border-slate-200 pb-4">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          AI Tạo đề thi cuối kì I chuẩn A4
        </h1>
        <p className="text-sm text-slate-600">
          Tự động sinh đề theo đúng khung mẫu trình bày THCS (tiêu đề 2 cột, bảng điểm bằng số/bằng chữ, đáp án &amp; hướng dẫn chấm trang riêng), có AI tự chấm điểm và phúc khảo khiếu nại.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-1.5">
          <label htmlFor="cfg-dept" className="text-xs font-semibold text-slate-700">
            Cơ quan chủ quản
          </label>
          <input
            id="cfg-dept"
            type="text"
            value={config.departmentName}
            onChange={(e) => onChange({ ...config, departmentName: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cfg-school" className="text-xs font-semibold text-slate-700">
            Tên trường
          </label>
          <input
            id="cfg-school"
            type="text"
            value={config.schoolName}
            onChange={(e) => onChange({ ...config, schoolName: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cfg-code" className="text-xs font-semibold text-slate-700">
            Mã đề
          </label>
          <input
            id="cfg-code"
            type="text"
            value={config.examCode}
            onChange={(e) => onChange({ ...config, examCode: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cfg-subject" className="text-xs font-semibold text-slate-700">
            Phạm vi môn thi
          </label>
          <select
            id="cfg-subject"
            value={config.subject}
            onChange={(e) => onChange({ ...config, subject: e.target.value as ExamConfig['subject'] })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="both">Tổ hợp Lịch sử &amp; Địa lí 8</option>
            <option value="dia-li">Chỉ môn Địa lí 8</option>
            <option value="lich-su">Chỉ môn Lịch sử 8</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cfg-mcq" className="text-xs font-semibold text-slate-700">
            Số câu trắc nghiệm (0,25đ/câu)
          </label>
          <select
            id="cfg-mcq"
            value={config.mcqCount}
            onChange={(e) => onChange({ ...config, mcqCount: Number(e.target.value) })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value={8}>8 câu (2,0 điểm)</option>
            <option value={12}>12 câu (3,0 điểm)</option>
            <option value={16}>16 câu (4,0 điểm)</option>
            <option value={20}>20 câu (5,0 điểm)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cfg-essay" className="text-xs font-semibold text-slate-700">
            Số câu tự luận ({formatScoreVi(plan.essaySectionPoints)} điểm)
          </label>
          <select
            id="cfg-essay"
            value={config.essayCount}
            onChange={(e) => onChange({ ...config, essayCount: Number(e.target.value) })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value={1}>1 câu tự luận</option>
            <option value={2}>2 câu tự luận</option>
            <option value={3}>3 câu tự luận</option>
            <option value={4}>4 câu tự luận</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cfg-duration" className="text-xs font-semibold text-slate-700">
            Thời gian làm bài
          </label>
          <select
            id="cfg-duration"
            value={config.durationMinutes}
            onChange={(e) => onChange({ ...config, durationMinutes: Number(e.target.value) })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value={45}>45 phút</option>
            <option value={60}>60 phút</option>
            <option value={90}>90 phút</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cfg-diff" className="text-xs font-semibold text-slate-700">
            Mức độ đề thi
          </label>
          <select
            id="cfg-diff"
            value={config.difficulty}
            onChange={(e) => onChange({ ...config, difficulty: e.target.value as ExamConfig['difficulty'] })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="basic">Cơ bản (bám sát đề cương)</option>
            <option value="standard">Chuẩn kiểm tra HK I</option>
            <option value="advanced">Nâng cao (thêm vận dụng)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cfg-year" className="text-xs font-semibold text-slate-700">
            Năm học
          </label>
          <input
            id="cfg-year"
            type="text"
            value={config.schoolYear}
            onChange={(e) => onChange({ ...config, schoolYear: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-slate-500 tabular-nums">
          Cấu trúc điểm: Trắc nghiệm {formatScoreVi(plan.mcqSectionPoints)}đ + Tự luận {formatScoreVi(plan.essaySectionPoints)}đ = 10,0 điểm
        </p>

        <button
          type="button"
          onClick={onGenerate}
          disabled={generating}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 transition-colors"
        >
          {generating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Đang biên soạn đề chuẩn A4...
            </>
          ) : (
            <>
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              Tạo đề thi bằng AI
            </>
          )}
        </button>
      </div>
    </section>
  );
}
