import type { TableData } from '../types';

interface DataTableProps {
  table: TableData;
}

export function DataTable({ table }: DataTableProps) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">{table.title}</p>
        {table.unitNote && (
          <p className="text-xs text-slate-500">{table.unitNote}</p>
        )}
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {table.headers.map((header, idx) => (
                <th
                  key={header}
                  scope="col"
                  className={`px-3 py-2.5 font-semibold text-slate-700 whitespace-nowrap ${
                    idx === 0 ? 'sticky left-0 z-10 bg-slate-50 border-r border-slate-200' : 'text-center font-mono tabular-nums'
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {table.rows.map((row) => (
              <tr key={row.label} className="hover:bg-slate-50/70 transition-colors">
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-r border-slate-200 bg-white px-3 py-2.5 font-medium text-slate-800 whitespace-nowrap"
                >
                  {row.label}
                </th>
                {row.values.map((val, idx) => (
                  <td
                    key={`${row.label}-${idx}`}
                    className="px-2.5 py-2.5 text-center font-mono text-[13px] text-slate-800 tabular-nums whitespace-nowrap"
                  >
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
