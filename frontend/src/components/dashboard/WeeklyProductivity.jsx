import Card from '../ui/Card'

export default function WeeklyProductivity({ data }) {
  const maxFocus = Math.max(...data.map((d) => d.focus))
  const maxTasks = Math.max(...data.map((d) => d.tasks))

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Weekly Productivity</h3>
        <div className="flex items-center gap-3 text-[11px] text-neutral-500 dark:text-neutral-400">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-sm bg-[#4f6ef7]" />
            Focus %
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-sm bg-neutral-300 dark:bg-neutral-600" />
            Tasks
          </span>
        </div>
      </div>

      {/* SVG bar chart */}
      <div className="w-full" role="img" aria-label="Weekly productivity chart">
        <svg viewBox="0 0 420 120" className="w-full" preserveAspectRatio="xMidYMid meet">
          {/* Y-axis grid lines */}
          {[0, 25, 50, 75, 100].map((pct) => {
            const y = 100 - pct
            return (
              <g key={pct}>
                <line x1="30" y1={y} x2="415" y2={y} stroke="currentColor" strokeWidth="0.5" className="text-neutral-100 dark:text-neutral-800" />
                <text x="24" y={y + 3} textAnchor="end" fontSize="7" className="fill-neutral-400">{pct}</text>
              </g>
            )
          })}

          {/* Bars */}
          {data.map((d, i) => {
            const barW = 22
            const gap = 52
            const xBase = 38 + i * gap
            const focusH = (d.focus / maxFocus) * 90
            const tasksH = (d.tasks / maxTasks) * 90

            return (
              <g key={d.day}>
                {/* Focus bar */}
                <rect
                  x={xBase}
                  y={100 - focusH}
                  width={barW / 2 - 1}
                  height={focusH}
                  rx="2"
                  className="fill-[#4f6ef7]"
                  opacity="0.85"
                />
                {/* Tasks bar */}
                <rect
                  x={xBase + barW / 2 + 1}
                  y={100 - tasksH}
                  width={barW / 2 - 1}
                  height={tasksH}
                  rx="2"
                  className="fill-neutral-300 dark:fill-neutral-600"
                />
                {/* Day label */}
                <text x={xBase + barW / 2} y="115" textAnchor="middle" fontSize="8" className="fill-neutral-400">{d.day}</text>
              </g>
            )
          })}
        </svg>
      </div>
    </Card>
  )
}
