import {
  COMMON_MISTAKES,
  DAI_VIET_SUMMARY_TABLE,
  HA_NOI_TABLE,
  SONG_HONG_TABLE,
} from '../data/questions';
import { HaNoiClimograph, SongHongChart } from './ClimateCharts';
import { DataTable } from './DataTable';

export function SummaryView() {
  return (
    <div className="mx-auto max-w-[1080px] px-4 py-6 sm:px-6 sm:py-8 space-y-10">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Bảng tóm tắt nhanh
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Tổng hợp số liệu trọng tâm Địa lí 8, bảng kiến thức Đại Việt XVI–XVIII và các lưu ý dễ nhầm lẫn.
        </p>
      </div>

      {/* Sông Hồng */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-teal-800">Địa lí 8 · Phần III, Câu 1</p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Lưu lượng nước Sông Hồng (Trạm Sơn Tây)
          </h2>
        </div>

        <DataTable table={SONG_HONG_TABLE} />
        <SongHongChart />

        <div className="border-t border-slate-200 pt-4 grid gap-3 sm:grid-cols-3 text-sm">
          <div>
            <p className="text-xs text-slate-500">Tháng lớn nhất / nhỏ nhất</p>
            <p className="mt-0.5 font-semibold text-slate-900 tabular-nums">
              Tháng 8 (9.246 m³/s) · Tháng 3 (914 m³/s)
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Trung bình năm</p>
            <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
              43.591 / 12 ≈ 3.632,6 m³/s
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Mùa lũ (&gt; TB năm)</p>
            <p className="mt-0.5 font-semibold text-slate-900 tabular-nums">
              Tháng 6, 7, 8, 9, 10 (5 tháng)
            </p>
          </div>
        </div>
      </section>

      {/* Hà Nội */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-teal-800">Địa lí 8 · Phần III, Câu 2</p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Nhiệt độ và lượng mưa tại Hà Nội
          </h2>
        </div>

        <DataTable table={HA_NOI_TABLE} />
        <HaNoiClimograph />

        <div className="border-t border-slate-200 pt-4 grid gap-3 sm:grid-cols-2 text-sm">
          <div>
            <p className="text-xs text-slate-500">Biên độ nhiệt độ trung bình năm</p>
            <p className="mt-0.5 font-semibold text-slate-900 tabular-nums">
              29,4°C (T7) – 16,6°C (T1) = 12,8°C
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Tổng lượng mưa trung bình năm</p>
            <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
              1.670 mm
            </p>
          </div>
        </div>
      </section>

      {/* Đại Việt XVI-XVIII */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-amber-800">Lịch sử 8 · Phần B, Tư liệu 2</p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Kinh tế, văn hóa, tôn giáo Đại Việt (thế kỉ XVI – XVIII)
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {DAI_VIET_SUMMARY_TABLE.map((sec) => (
            <div key={sec.heading} className="space-y-3 border-t border-slate-200 pt-4 md:border-t-0 md:pt-0">
              <h3 className="font-semibold text-slate-900 border-b border-slate-200 pb-2">
                {sec.heading}
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
                {sec.items.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-500">Tổng hợp lưu ý</p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Các điểm dễ nhầm lẫn cần ghi nhớ
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th scope="col" className="py-2.5 pr-4 font-semibold">Chủ đề</th>
                <th scope="col" className="py-2.5 pr-4 font-semibold">Hay nhầm lẫn</th>
                <th scope="col" className="py-2.5 font-semibold">Ghi nhớ đúng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMMON_MISTAKES.map((row, idx) => (
                <tr key={idx}>
                  <td className="py-3 pr-4 font-medium text-slate-900 align-top whitespace-nowrap">
                    {row.topic}
                  </td>
                  <td className="py-3 pr-4 text-red-800 align-top">
                    {row.mistake}
                  </td>
                  <td className="py-3 text-emerald-900 font-medium align-top">
                    {row.correct}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
