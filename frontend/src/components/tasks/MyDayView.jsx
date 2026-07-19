import { useState } from 'react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Card from '../ui/Card'

const TODAY = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
const AVAILABLE_MINUTES = 360 // 6 h focus time

function priorityRank(p) {
  return { urgent: 0, high: 1, medium: 2, low: 3 }[p] ?? 4
}

export default function MyDayView({ tasks }) {
  const todayTasks = tasks.filter((t) => !t.done && t.status !== 'Completed')
  const [agenda, setAgenda] = useState(todayTasks)
  const [optimized, setOptimized] = useState(false)
  const [explanation, setExplanation] = useState('')

  const totalMin = agenda.reduce((s, t) => s + (t.duration || 0), 0)
  const overloaded = totalMin > AVAILABLE_MINUTES

  const optimize = () => {
    const sorted = [...agenda].sort((a, b) => {
      const pr = priorityRank(a.priority) - priorityRank(b.priority)
      if (pr !== 0) return pr
      const da = a.due ? new Date(a.due) : new Date('9999-12-31')
      const db = b.due ? new Date(b.due) : new Date('9999-12-31')
      if (da - db !== 0) return da - db
      return (a.duration || 0) - (b.duration || 0)
    })
    setAgenda(sorted)
    setOptimized(true)
    setExplanation('Tasks reordered by: 1) Urgency, 2) Nearest due date, 3) Shorter duration — so the highest-impact work comes first and short tasks don\'t block critical ones.')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Summary card */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">{TODAY}</p>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">My Day</p>
          </div>
          <Button size="sm" onClick={optimize} disabled={optimized}>
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 8a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zm6-6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zm0 8a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Optimize my day
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { label: 'Scheduled tasks', value: agenda.length },
            { label: 'Planned workload', value: `${Math.floor(totalMin / 60)}h ${totalMin % 60}m` },
            { label: 'Available focus', value: `${AVAILABLE_MINUTES / 60}h` },
          ].map(({ label, value }) => (
            <div key={label} className="bg-neutral-50 dark:bg-neutral-800/50 rounded-lg px-3 py-2.5">
              <p className="text-[11px] text-neutral-400 mb-0.5">{label}</p>
              <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{value}</p>
            </div>
          ))}
        </div>

        {overloaded && (
          <div role="alert" className="mt-3 flex items-start gap-2 px-3 py-2.5 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-red-500 shrink-0 mt-0.5">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-red-600 dark:text-red-400">
              <strong>Overloaded:</strong> Total task time ({Math.floor(totalMin / 60)}h {totalMin % 60}m) exceeds available focus time ({AVAILABLE_MINUTES / 60}h). Consider deferring lower-priority tasks.
            </p>
          </div>
        )}
      </Card>

      {/* Optimization explanation */}
      {explanation && (
        <Card className="border-[#4f6ef7]/30 bg-[#4f6ef7]/5">
          <div className="flex items-start gap-2">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#4f6ef7] shrink-0 mt-0.5">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">{explanation}</p>
          </div>
        </Card>
      )}

      {/* Task agenda */}
      <Card>
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-3">Task agenda</h3>
        {agenda.length === 0 ? (
          <p className="text-xs text-neutral-400 text-center py-8">No pending tasks for today.</p>
        ) : (
          <ol className="space-y-2">
            {agenda.map((task, i) => (
              <li key={task.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                <span className="w-5 h-5 rounded-full bg-neutral-200 dark:bg-neutral-700 text-neutral-500 text-[10px] font-semibold flex items-center justify-center shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200 truncate">{task.title}</p>
                  <p className="text-[11px] text-neutral-400">{task.project} · {task.duration}m</p>
                </div>
                <Badge label={task.priority} variant={task.priority} />
                {task.due && <span className="text-[11px] text-neutral-400 hidden sm:block">{task.due}</span>}
              </li>
            ))}
          </ol>
        )}
      </Card>

      {/* AI planning recommendation */}
      <Card className="border-purple-200 dark:border-purple-900">
        <div className="flex items-start gap-2.5">
          <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-950 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zm0 16a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 mb-1">AI planning recommendation</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              You have {agenda.filter((t) => t.priority === 'urgent' || t.priority === 'high').length} high-priority tasks today.
              Starting with <strong className="text-neutral-700 dark:text-neutral-300">{agenda[0]?.title || 'your top task'}</strong> will
              protect your peak focus hours. Block your calendar from 10 AM – 12 PM for deep work.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
