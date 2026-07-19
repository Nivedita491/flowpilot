const HEIGHT = 140
const PAD_LEFT = 32
const PAD_RIGHT = 12
const PAD_TOP = 12
const PAD_BOTTOM = 28

export default function ProductivityTrend({ data }) {
  if (!data || data.length === 0) return null

  const W = 100 // percentage-based viewBox
  const maxScore = 100
  const minScore = 0

  const toX = (i) => PAD_LEFT + ((i / (data.length - 1)) * (W - PAD_LEFT - PAD_RIGHT))
  const toY = (score) => PAD_TOP + ((maxScore - score) / (maxScore - minScore)) * (HEIGHT - PAD_TOP - PAD_BOTTOM)

  const points = data.map((d, i) => [toX(i), toY(d.score)])
  const polyline = points.map((p) => p.join(',')).join(' ')

  // Fill path
  const fillPath = `M ${points[0][0]},${HEIGHT - PAD_BOTTOM} ` +
    points.map((p) => `L ${p[0]},${p[1]}`).join(' ') +
    ` L ${points[points.length - 1][0]},${HEIGHT - PAD_BOTTOM} Z`

  // Y grid lines
  const yGridLines = [0, 25, 50, 75, 100]

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Productivity trend</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">Daily score over selected period</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-[#4f6ef7] inline-block rounded" aria-hidden="true"/>Score</span>
        </div>
      </div>

      <div className="relative" role="img" aria-label="Productivity trend chart">
        <svg
          viewBox={`0 0 100 ${HEIGHT}`}
          preserveAspectRatio="none"
          className="w-full"
          style={{ height: HEIGHT }}
          aria-hidden="true"
        >
          {/* Y grid */}
          {yGridLines.map((v) => {
            const y = toY(v)
            return (
              <g key={v}>
                <line x1={PAD_LEFT} y1={y} x2={100 - PAD_RIGHT} y2={y}
                  stroke="currentColor" strokeWidth="0.3"
                  className="text-neutral-200 dark:text-neutral-700" />
                <text x={PAD_LEFT - 2} y={y + 1} textAnchor="end" fontSize="3.5"
                  className="fill-neutral-400 dark:fill-neutral-500">{v}</text>
              </g>
            )
          })}

          {/* Fill */}
          <path d={fillPath} fill="#4f6ef7" fillOpacity="0.08" />

          {/* Line */}
          <polyline points={polyline} fill="none" stroke="#4f6ef7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Dots */}
          {points.map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r="1.5" fill="#4f6ef7" />
          ))}

          {/* X axis labels — show every nth label depending on data length */}
          {data.map((d, i) => {
            const skip = data.length > 14 ? 4 : data.length > 7 ? 2 : 1
            if (i % skip !== 0 && i !== data.length - 1) return null
            const label = d.day.split(' ').pop() // just the date/number
            return (
              <text key={i} x={toX(i)} y={HEIGHT - 4} textAnchor="middle" fontSize="3.5"
                className="fill-neutral-400 dark:fill-neutral-500">{label}</text>
            )
          })}
        </svg>

        {/* Screen-reader table */}
        <table className="sr-only" aria-label="Productivity trend data">
          <thead><tr><th>Day</th><th>Score</th><th>Tasks</th><th>Focus hours</th></tr></thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={i}><td>{d.day}</td><td>{d.score}</td><td>{d.tasks}</td><td>{d.focus}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
