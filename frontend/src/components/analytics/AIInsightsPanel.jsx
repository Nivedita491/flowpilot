import { useState } from 'react'
import { aiInsights as initialInsights } from '../../data/analyticsData'

export default function AIInsightsPanel() {
  const [insights, setInsights] = useState(initialInsights)

  const act = (id, field) => {
    setInsights((prev) => prev.map((ins) => ins.id === id ? { ...ins, [field]: true } : ins))
  }

  const visible = insights.filter((ins) => !ins.dismissed)

  if (visible.length === 0) {
    return (
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4">
        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">AI insights</p>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">All insights reviewed. Check back after your next working day.</p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">AI insights</p>
        <span className="px-2 py-0.5 text-xs rounded-full bg-[#4f6ef7]/10 text-[#4f6ef7] font-medium">{visible.length} active</span>
      </div>

      <ul className="space-y-3" aria-label="AI productivity insights">
        {visible.map((ins) => (
          <li key={ins.id} className={`rounded-xl border p-4 transition-opacity ${ins.accepted ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10' : 'border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50'}`}>
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">{ins.title}</p>
              {ins.accepted && <span className="text-xs text-green-600 dark:text-green-400 font-medium shrink-0">✓ Accepted</span>}
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-1 leading-relaxed">{ins.observation}</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-500 mb-1 font-mono">{ins.metric}</p>
            <p className="text-xs text-[#4f6ef7] dark:text-[#7b9ef7] mb-1">→ {ins.recommendation}</p>
            <p className="text-xs text-green-600 dark:text-green-400 mb-3">Impact: {ins.impact}</p>
            {!ins.accepted && (
              <div className="flex gap-2">
                <button
                  onClick={() => act(ins.id, 'accepted')}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#4f6ef7] text-white hover:bg-[#3b5bdb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
                >
                  Accept
                </button>
                <button
                  onClick={() => act(ins.id, 'dismissed')}
                  className="px-3 py-1.5 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
                >
                  Dismiss
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
