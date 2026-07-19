import Badge from '../ui/Badge'
import { ASSIGNEES, STATUSES } from '../../data/tasksData'

export default function TaskCard({ task, onStatusChange, onOpen }) {
  const assignee = ASSIGNEES.find((a) => a.id === task.assignee)

  return (
    <div
      className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-3 cursor-pointer hover:border-[#4f6ef7]/40 hover:shadow-sm transition-all group"
      onClick={() => onOpen(task)}
      role="button"
      tabIndex={0}
      aria-label={`Open task: ${task.title}`}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(task)}
    >
      <p className={`text-xs font-medium leading-snug mb-2 ${task.done ? 'line-through text-neutral-400' : 'text-neutral-800 dark:text-neutral-100'}`}>
        {task.title}
      </p>

      {task.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.tags.map((t) => (
            <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500">{t}</span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-1.5 flex-wrap mb-2">
        <Badge label={task.priority} variant={task.priority} />
        <span className="text-[11px] text-neutral-400">{task.project}</span>
      </div>

      <div className="flex items-center justify-between text-[11px] text-neutral-400">
        <div className="flex items-center gap-2">
          {task.due && <span>{task.due}</span>}
          <span>{task.duration}m</span>
        </div>
        {assignee && (
          <span className="w-5 h-5 rounded-full bg-[#4f6ef7]/15 text-[#4f6ef7] text-[9px] font-semibold flex items-center justify-center" title={assignee.name}>
            {assignee.initials}
          </span>
        )}
      </div>

      {/* Quick status move */}
      <div className="mt-2 pt-2 border-t border-neutral-100 dark:border-neutral-800 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="w-full text-[11px] py-1 px-2 rounded border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 focus:outline-none focus:border-[#4f6ef7]"
          aria-label="Move to column"
        >
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
    </div>
  )
}
