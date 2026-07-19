import { timeAllocation } from '../../data/analyticsData'

export default function TimeAllocation() {
  const total = timeAllocation.reduce((s, d) => s + d.hours, 0)

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4 space-y-4">
      <div>
        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Time allocation</p>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">{total}h total tracked</p>
      </div>

      {/* Stacked bar */}
      <div>
        <div className="flex w-full h-6 rounded-lg overflow-hidden" role="img" aria-label="Time allocation bar chart">
          {timeAllocation.map((d) => (
            <div
              key={d.label}
              style={{ width: `${(d.hours / total) * 100}%`, backgroundColor: d.color }}
              title={`${d.label}: ${d.hours}h (${Math.round((d.hours / total) * 100)}%)`}
              className="transition-all duration-500"
            />
          ))}
        </div>
        {/* SR text alternative */}
        <table className="sr-only">
          <thead><tr><th>Category</th><th>Hours</th><th>Percentage</th></tr></thead>
          <tbody>
            {timeAllocation.map((d) => (
              <tr key={d.label}><td>{d.label}</td><td>{d.hours}h</td><td>{Math.round((d.hours / total) * 100)}%</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend + bars */}
      <div className="space-y-2.5">
        {timeAllocation.map((d) => {
          const pct = Math.round((d.hours / total) * 100)
          return (
            <div key={d.label} className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: d.color }} aria-hidden="true" />
              <span className="w-24 text-neutral-600 dark:text-neutral-400 truncate">{d.label}</span>
              <div className="flex-1 bg-neutral-100 dark:bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: d.color }} />
              </div>
              <span className="w-10 text-right text-neutral-700 dark:text-neutral-300 font-medium">{d.hours}h</span>
              <span className="w-8 text-right text-neutral-400">{pct}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
