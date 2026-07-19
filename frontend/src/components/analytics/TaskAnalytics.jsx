import { taskAnalytics } from '../../data/analyticsData'

function HBar({ label, value, max, color }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-24 shrink-0 text-neutral-600 dark:text-neutral-400 truncate" title={label}>{label}</span>
      <div className="flex-1 bg-neutral-100 dark:bg-neutral-800 rounded-full h-2 overflow-hidden" role="progressbar" aria-valuenow={value} aria-valuemax={max} aria-label={`${label}: ${value}`}>
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: color || '#4f6ef7' }} />
      </div>
      <span className="w-6 text-right text-neutral-700 dark:text-neutral-300 font-medium">{value}</span>
    </div>
  )
}

function CompletedByDay({ labels, values }) {
  const max = Math.max(...values)
  return (
    <div className="flex items-end gap-1 h-20" role="img" aria-label="Tasks completed by day">
      {values.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full rounded-t bg-[#4f6ef7] transition-all duration-500 min-h-[2px]"
            style={{ height: `${max > 0 ? (v / max) * 64 : 0}px` }}
            aria-hidden="true"
            title={`${labels[i]}: ${v} tasks`}
          />
          <span className="text-xs text-neutral-400" aria-hidden="true">{labels[i]}</span>
        </div>
      ))}
      <table className="sr-only">
        <thead><tr><th>Day</th><th>Tasks completed</th></tr></thead>
        <tbody>{labels.map((l, i) => <tr key={l}><td>{l}</td><td>{values[i]}</td></tr>)}</tbody>
      </table>
    </div>
  )
}

export default function TaskAnalytics() {
  const { byProject, byPriority, completedByDay, dayLabels, avgCompletionTime, overdueCount } = taskAnalytics

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4 space-y-5">
      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Task analytics</p>

      {/* Stat pills */}
      <div className="flex flex-wrap gap-3">
        <Pill label="Avg completion time" value={avgCompletionTime} />
        <Pill label="Overdue tasks" value={overdueCount} accent="red" />
      </div>

      {/* Completed by day */}
      <div>
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-3">Tasks completed by day</p>
        <CompletedByDay labels={dayLabels} values={completedByDay} />
      </div>

      {/* By project */}
      <div>
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">By project</p>
        <div className="space-y-2">
          {byProject.map((p) => (
            <HBar key={p.name} label={p.name} value={p.completed} max={p.total} />
          ))}
        </div>
      </div>

      {/* By priority */}
      <div>
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">By priority</p>
        <div className="space-y-2">
          {byPriority.map((p) => (
            <HBar key={p.label} label={p.label} value={p.completed} max={p.total} color={p.color} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Pill({ label, value, accent }) {
  return (
    <div className="flex flex-col px-3 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700">
      <span className={`text-base font-bold ${accent === 'red' ? 'text-red-500' : 'text-neutral-900 dark:text-neutral-100'}`}>{value}</span>
      <span className="text-xs text-neutral-500 dark:text-neutral-400">{label}</span>
    </div>
  )
}
