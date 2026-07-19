const PRIORITY_STYLES = {
  urgent: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20',
  high: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20',
  medium: 'text-[#4f6ef7] bg-[#4f6ef7]/10',
  low: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20',
}

export default function DocumentActionItems({ items, onToggle, onAddToTasks }) {
  if (!items || items.length === 0) {
    return (
      <div className="text-center py-12 text-sm text-neutral-500 dark:text-neutral-400">
        No action items extracted from this document.
      </div>
    )
  }

  return (
    <ul className="space-y-3" aria-label="Action items">
      {items.map((item) => (
        <li key={item.id} className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
          {/* Checkbox */}
          <input
            type="checkbox"
            id={`ai-check-${item.id}`}
            checked={item.done}
            onChange={() => onToggle(item.id)}
            className="mt-0.5 w-4 h-4 rounded border-neutral-300 dark:border-neutral-600 text-[#4f6ef7] accent-[#4f6ef7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] cursor-pointer shrink-0"
          />

          <div className="flex-1 min-w-0">
            <label htmlFor={`ai-check-${item.id}`} className={`text-sm font-medium cursor-pointer ${item.done ? 'line-through text-neutral-400 dark:text-neutral-500' : 'text-neutral-800 dark:text-neutral-200'}`}>
              {item.task}
            </label>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <span className="text-xs text-neutral-500 dark:text-neutral-400">👤 {item.owner}</span>
              {item.due && <span className="text-xs text-neutral-500 dark:text-neutral-400">📅 {item.due}</span>}
              <span className={`px-1.5 py-0.5 text-xs rounded-full font-medium ${PRIORITY_STYLES[item.priority] || PRIORITY_STYLES.medium}`}>
                {item.priority}
              </span>
            </div>
          </div>

          {/* Add to tasks */}
          <button
            onClick={() => onAddToTasks(item.id)}
            disabled={item.addedToTasks}
            aria-label={item.addedToTasks ? 'Already added to tasks' : `Add "${item.task}" to tasks`}
            className={`shrink-0 mt-0.5 px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
              item.addedToTasks
                ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800 cursor-default'
                : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:border-[#4f6ef7] hover:text-[#4f6ef7]'
            }`}
          >
            {item.addedToTasks ? '✓ Added' : '+ Tasks'}
          </button>
        </li>
      ))}
    </ul>
  )
}
