import { useState } from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'

export default function AIRecommendations({ recommendations: initial }) {
  const [items, setItems] = useState(initial.map((r) => ({ ...r, state: 'idle' })))

  const act = (id, state) => {
    setItems((prev) => prev.map((r) => (r.id === id ? { ...r, state } : r)))
  }

  const visible = items.filter((r) => r.state !== 'dismissed')

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">AI Recommendations</h3>
        <span className="text-xs text-[#4f6ef7] font-medium">{visible.length} active</span>
      </div>
      {visible.length === 0 ? (
        <p className="text-xs text-neutral-400 py-4 text-center">All recommendations handled. Well done!</p>
      ) : (
        <div className="space-y-2.5">
          {visible.map((rec) => (
            <div
              key={rec.id}
              className={`rounded-xl border p-3.5 transition-all ${
                rec.state === 'accepted'
                  ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30'
                  : 'border-neutral-200 dark:border-neutral-800'
              }`}
            >
              <div className="flex items-start gap-2 mb-2">
                <div className="w-5 h-5 rounded-full bg-[#4f6ef7]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 text-[#4f6ef7]">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM6.293 5.707a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414l-.707-.707zM2 11a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zM15 10a1 1 0 100 2h1a1 1 0 100-2h-1zM12.293 6.414l.707-.707a1 1 0 111.414 1.414l-.707.707a1 1 0 01-1.414-1.414z" />
                    <path d="M10 7a3 3 0 100 6 3 3 0 000-6z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-900 dark:text-neutral-100 leading-snug">{rec.recommendation}</p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-relaxed">{rec.reasoning}</p>
                </div>
              </div>
              {rec.state === 'accepted' ? (
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium pl-7">✓ Accepted — {rec.action}</p>
              ) : (
                <div className="flex items-center gap-2 pl-7">
                  <Button size="sm" variant="primary" onClick={() => act(rec.id, 'accepted')}>{rec.action}</Button>
                  <Button size="sm" variant="ghost" onClick={() => act(rec.id, 'dismissed')}>Dismiss</Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
