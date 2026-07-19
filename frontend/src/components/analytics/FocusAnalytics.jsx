import { focusAnalytics } from '../../data/analyticsData'

export default function FocusAnalytics() {
  const { byDay, dayLabels, longestSession, avgSession, goalCompletion, mostProductiveTime, weeklyGoal, achieved } = focusAnalytics
  const max = Math.max(...byDay)

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4 space-y-5">
      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Focus analytics</p>

      {/* Goal completion */}
      <div>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-neutral-600 dark:text-neutral-400">Weekly focus goal</span>
          <span className="font-medium text-neutral-800 dark:text-neutral-200">{achieved}h / {weeklyGoal}h</span>
        </div>
        <div className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-full h-2" role="progressbar" aria-valuenow={goalCompletion} aria-valuemin={0} aria-valuemax={100} aria-label={`Focus goal: ${goalCompletion}%`}>
          <div className="h-full rounded-full bg-[#4f6ef7] transition-all duration-500" style={{ width: `${goalCompletion}%` }} />
        </div>
        <p className="text-xs text-neutral-400 mt-1">{goalCompletion}% of goal met</p>
      </div>

      {/* Focus by day bars */}
      <div>
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-3">Focus hours by day</p>
        <div className="flex items-end gap-1 h-20" role="img" aria-label="Focus hours by day">
          {byDay.map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t bg-[#4f6ef7]/70 transition-all duration-500 min-h-[2px]"
                style={{ height: `${max > 0 ? (v / max) * 64 : 0}px` }}
                title={`${dayLabels[i]}: ${v}h`}
                aria-hidden="true"
              />
              <span className="text-xs text-neutral-400" aria-hidden="true">{dayLabels[i]}</span>
            </div>
          ))}
          <table className="sr-only">
            <thead><tr><th>Day</th><th>Focus hours</th></tr></thead>
            <tbody>{dayLabels.map((l, i) => <tr key={l}><td>{l}</td><td>{byDay[i]}h</td></tr>)}</tbody>
          </table>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <Stat label="Longest session" value={longestSession} />
        <Stat label="Average session" value={avgSession} />
        <Stat label="Most productive" value={mostProductiveTime} wide />
      </div>
    </div>
  )
}

function Stat({ label, value, wide }) {
  return (
    <div className={`px-3 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-800 ${wide ? 'col-span-2' : ''}`}>
      <p className="text-neutral-500 dark:text-neutral-400 mb-0.5">{label}</p>
      <p className="font-semibold text-neutral-800 dark:text-neutral-200">{value}</p>
    </div>
  )
}
