const SONG_HONG_VALUES = [1318, 1100, 914, 1071, 1893, 4692, 7986, 9246, 6690, 4122, 2813, 1746];
const SONG_HONG_AVG = 3632.6;

const HA_NOI_TEMP = [16.6, 17.7, 20.3, 24.2, 27.6, 29.3, 29.4, 28.7, 27.7, 25.3, 21.9, 18.3];
const HA_NOI_RAIN = [22.5, 24.6, 47.0, 91.8, 185.4, 253.3, 280.1, 309.4, 228.3, 140.7, 66.7, 20.2];

export function SongHongChart() {
  const width = 680;
  const height = 240;
  const pad = { top: 20, right: 20, bottom: 34, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxVal = 10000;
  const barStep = plotW / 12;
  const barW = barStep * 0.62;
  const avgY = pad.top + plotH - (SONG_HONG_AVG / maxVal) * plotH;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-600">
        <span className="font-semibold text-slate-800">Biểu đồ lưu lượng dòng chảy Sông Hồng (Sơn Tây)</span>
        <span className="inline-flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-teal-700" aria-hidden="true" />
            Mùa lũ (T6–T10, &gt; TB năm)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-slate-300" aria-hidden="true" />
            Mùa cạn
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-amber-700" aria-hidden="true" />
            TB năm: 3.632,6 m³/s
          </span>
        </span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[520px]"
          role="img"
          aria-label="Biểu đồ cột lưu lượng nước trung bình tháng của sông Hồng tại trạm Sơn Tây. Đỉnh lũ tháng 8 là 9.246 m³/s, thấp nhất tháng 3 là 914 m³/s."
        >
          {[0, 2500, 5000, 7500, 10000].map((tick) => {
            const y = pad.top + plotH - (tick / maxVal) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={width - pad.right}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray={tick === 0 ? undefined : '3 3'}
                />
                <text
                  x={pad.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 text-[10px] font-mono"
                >
                  {tick === 0 ? '0' : `${tick / 1000}k`}
                </text>
              </g>
            );
          })}

          {SONG_HONG_VALUES.map((val, i) => {
            const isFlood = val > SONG_HONG_AVG;
            const h = (val / maxVal) * plotH;
            const x = pad.left + i * barStep + (barStep - barW) / 2;
            const y = pad.top + plotH - h;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  rx={3}
                  className={isFlood ? 'fill-teal-700' : 'fill-slate-300'}
                />
                <text
                  x={x + barW / 2}
                  y={height - 12}
                  textAnchor="middle"
                  className={`text-[10px] font-mono ${isFlood ? 'fill-teal-900 font-semibold' : 'fill-slate-600'}`}
                >
                  T{i + 1}
                </text>
              </g>
            );
          })}

          <line
            x1={pad.left}
            y1={avgY}
            x2={width - pad.right}
            y2={avgY}
            stroke="#B45309"
            strokeWidth={1.75}
            strokeDasharray="6 4"
          />
          <text
            x={pad.left + 6}
            y={avgY - 6}
            className="fill-amber-800 text-[10px] font-mono font-semibold"
          >
            TB: 3.632,6
          </text>
        </svg>
      </div>
    </div>
  );
}

export function HaNoiClimograph() {
  const width = 680;
  const height = 250;
  const pad = { top: 24, right: 44, bottom: 34, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxRain = 360;
  const maxTemp = 35;
  const minTemp = 10;
  const barStep = plotW / 12;
  const barW = barStep * 0.56;

  const tempPoints = HA_NOI_TEMP.map((t, i) => {
    const x = pad.left + i * barStep + barStep / 2;
    const y = pad.top + plotH - ((t - minTemp) / (maxTemp - minTemp)) * plotH;
    return { x, y, t };
  });
  const pathD = tempPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-600">
        <span className="font-semibold text-slate-800">Biểu đồ nhiệt độ &amp; lượng mưa Hà Nội</span>
        <span className="inline-flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-sky-600/80" aria-hidden="true" />
            Lượng mưa (mm)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-red-600" aria-hidden="true" />
            Nhiệt độ (°C)
          </span>
        </span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[520px]"
          role="img"
          aria-label="Biểu đồ nhiệt độ và lượng mưa tại Hà Nội. Nhiệt độ cao nhất tháng 7 đạt 29,4°C, thấp nhất tháng 1 là 16,6°C. Tổng lượng mưa 1.670 mm."
        >
          {[0, 90, 180, 270, 360].map((tick) => {
            const y = pad.top + plotH - (tick / maxRain) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={width - pad.right}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray={tick === 0 ? undefined : '3 3'}
                />
                <text
                  x={pad.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-sky-800 text-[10px] font-mono"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {[10, 15, 20, 25, 30, 35].map((t) => {
            const y = pad.top + plotH - ((t - minTemp) / (maxTemp - minTemp)) * plotH;
            return (
              <text
                key={t}
                x={width - pad.right + 8}
                y={y + 4}
                textAnchor="start"
                className="fill-red-700 text-[10px] font-mono"
              >
                {t}°
              </text>
            );
          })}

          {HA_NOI_RAIN.map((rain, i) => {
            const h = (rain / maxRain) * plotH;
            const x = pad.left + i * barStep + (barStep - barW) / 2;
            const y = pad.top + plotH - h;
            return (
              <g key={i}>
                <rect x={x} y={y} width={barW} height={h} rx={2} className="fill-sky-600/80" />
                <text
                  x={x + barW / 2}
                  y={height - 12}
                  textAnchor="middle"
                  className="fill-slate-600 text-[10px] font-mono"
                >
                  T{i + 1}
                </text>
              </g>
            );
          })}

          <path d={pathD} fill="none" stroke="#DC2626" strokeWidth={2.25} strokeLinejoin="round" />
          {tempPoints.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={3} className="fill-white stroke-red-600" strokeWidth={1.75} />
          ))}
        </svg>
      </div>
    </div>
  );
}
