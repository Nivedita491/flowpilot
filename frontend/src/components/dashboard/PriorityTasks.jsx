import { useState } from 'react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

export default function PriorityTasks({ tasks: initialTasks }) {
  const [tasks, setTasks] = useState(initialTasks)

  const toggle = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Priority Tasks</h3>
        <span className="text-xs text-neutral-400">{tasks.filter((t) => t.done).length}/{tasks.length} done</span>
      </div>
      <ul className="space-y-1.5">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`flex items-center gap-3 p-2.5 rounded-lg transition-colors ${task.done ? 'opacity-50' : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/50'}`}
          >
            <button
              onClick={() => toggle(task.id)}
              aria-label={task.done ? 'Mark incomplete' : 'Mark complete'}
              className={`shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                task.done
                  ? 'bg-[#4f6ef7] border-[#4f6ef7]'
                  : 'border-neutral-300 dark:border-neutral-600 hover:border-[#4f6ef7]'
              }`}
            >
              {task.done && (
                <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-medium truncate ${task.done ? 'line-through text-neutral-400' : 'text-neutral-800 dark:text-neutral-200'}`}>
                {task.name}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] text-neutral-400">{task.project}</span>
                <span className="text-neutral-200 dark:text-neutral-700">·</span>
                <span className="text-[11px] text-neutral-400">{task.duration}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Badge label={task.priority} variant={task.priority} />
              <span className="text-[11px] text-neutral-400">{task.due}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
