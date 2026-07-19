import TaskCard from './TaskCard'

const COLUMN_COLORS = {
  Backlog:    'bg-neutral-100 dark:bg-neutral-800/50 text-neutral-500',
  'To Do':    'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400',
  'In Progress': 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400',
  Review:     'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400',
  Completed:  'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400',
}

export default function TaskColumn({ status, tasks, onStatusChange, onOpen, onAddTask }) {
  const colorCls = COLUMN_COLORS[status] || COLUMN_COLORS.Backlog

  return (
    <div className="flex flex-col min-w-[220px] w-[220px] xl:w-[240px] shrink-0">
      {/* Column header */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colorCls}`}>{status}</span>
          <span className="text-xs text-neutral-400">{tasks.length}</span>
        </div>
        <button
          onClick={() => onAddTask(status)}
          aria-label={`Add task to ${status}`}
          className="w-5 h-5 flex items-center justify-center rounded text-neutral-400 hover:text-[#4f6ef7] hover:bg-[#4f6ef7]/10 transition-colors"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Cards */}
      <div className="flex-1 space-y-2 min-h-[120px]">
        {tasks.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-neutral-200 dark:border-neutral-800 h-16 flex items-center justify-center text-[11px] text-neutral-400">
            Empty
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} onOpen={onOpen} />
          ))
        )}
      </div>
    </div>
  )
}
