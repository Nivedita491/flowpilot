export default function AnalyticsMetrics({ data, comparison }) {
  const items = [
    { key: 'productivityScore', label: 'Productivity score', icon: '⚡' },
    { key: 'tasksCompleted', label: 'Tasks completed', icon: '✓' },
    { key: 'focusHours', label: 'Focus hours', icon: '🎯' },
    { key: 'meetingHours', label: 'Meeting hours', icon: '📅' },
    { key: 'timeSaved', label: 'Time saved', icon: '⏱' },
    { key: 'completionRate', label: 'Completion rate', icon: '📈' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {items.map(({ key, label, icon }) => {
        const d = data[key]
        if (!d) return null
        const delta = d.value - d.prev
        const pct = d.prev > 0 ? Math.round((delta / d.prev) * 100) : 0
        const up = delta >= 0

        return (
          <div key={key} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-base" aria-hidden="true">{icon}</span>
              {comparison && (
                <span className={`text-xs font-medium flex items-center gap-0.5 ${up ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}
                  aria-label={`${up ? 'Up' : 'Down'} ${Math.abs(pct)}% vs previous period`}>
                  {up ? '↑' : '↓'}{Math.abs(pct)}%
                </span>
              )}
            </div>
            <p className="text-xl font-bold text-neutral-900 dark:text-neutral-100 leading-none mb-0.5">
              {d.value}{d.unit}
            </p>
            {comparison && (
              <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-1">
                prev: {d.prev}{d.unit}
              </p>
            )}
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-0.5">{label}</p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500">{d.note}</p>
          </div>
        )
      })}
    </div>
  )
}
