import { useState } from 'react'
import Badge from '../ui/Badge'
import { ASSIGNEES, STATUSES } from '../../data/tasksData'

export default function TaskListItem({ task, onToggle, onStatusChange, onDelete, onOpen }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const assignee = ASSIGNEES.find((a) => a.id === task.assignee)

  return (
    <li className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-colors cursor-pointer
      ${task.done
        ? 'border-neutral-100 dark:border-neutral-800/50 bg-neutral-50/30 dark:bg-neutral-900/30 opacity-60'
        : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-[#4f6ef7]/30'
      }`}
      onClick={() => onOpen(task)}
    >
      {/* Checkbox */}
      <button
        onClick={(e) => { e.stopPropagation(); onToggle(task.id) }}
        aria-label={task.done ? 'Mark incomplete' : 'Mark complete'}
        className={`shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
          task.done ? 'bg-[#4f6ef7] border-[#4f6ef7]' : 'border-neutral-300 dark:border-neutral-600 hover:border-[#4f6ef7]'
        }`}
      >
        {task.done && (
          <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Title + desc */}
      <div className="flex-1 min-w-0">
        <p className={`text-xs font-medium truncate ${task.done ? 'line-through text-neutral-400' : 'text-neutral-800 dark:text-neutral-200'}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-[11px] text-neutral-400 truncate mt-0.5">{task.description}</p>
        )}
        {task.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {task.tags.map((t) => (
              <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500">{t}</span>
            ))}
          </div>
        )}
      </div>

      {/* Meta — hidden on mobile */}
      <div className="hidden md:flex items-center gap-3 shrink-0 text-xs text-neutral-500 dark:text-neutral-400">
        <span className="w-20 truncate">{task.project}</span>
        {assignee && (
          <span className="w-6 h-6 rounded-full bg-[#4f6ef7]/15 text-[#4f6ef7] text-[10px] font-semibold flex items-center justify-center" title={assignee.name}>
            {assignee.initials}
          </span>
        )}
        <Badge label={task.priority} variant={task.priority} />
        {/* Status selector */}
        <select
          value={task.status}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => { e.stopPropagation(); onStatusChange(task.id, e.target.value) }}
          className="text-[11px] py-0.5 px-1.5 rounded border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 focus:outline-none focus:border-[#4f6ef7]"
          aria-label="Change status"
        >
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <span>{task.due || '—'}</span>
        <span>{task.duration}m</span>
      </div>

      {/* More actions */}
      <div className="relative shrink-0" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="More actions"
          aria-expanded={menuOpen}
          className="opacity-0 group-hover:opacity-100 focus:opacity-100 w-6 h-6 flex items-center justify-center rounded text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zm4 2a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-full mt-1 z-20 w-36 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg py-1 text-xs">
            <button className="w-full text-left px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
              onClick={() => { setMenuOpen(false); onOpen(task) }}>View details</button>
            <button className="w-full text-left px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-red-500"
              onClick={() => { setMenuOpen(false); onDelete(task.id) }}>Delete</button>
          </div>
        )}
      </div>
    </li>
  )
}
