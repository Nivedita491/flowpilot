import { useState } from 'react'
import TaskViewSwitcher from './TaskViewSwitcher'
import Button from '../ui/Button'

const SORT_OPTIONS = [
  { value: 'due', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'title', label: 'Title' },
  { value: 'status', label: 'Status' },
]

const PRIORITY_FILTERS = ['All', 'urgent', 'high', 'medium', 'low']
const STATUS_FILTERS = ['All', 'Backlog', 'To Do', 'In Progress', 'Review', 'Completed']

export default function TaskToolbar({
  view, onViewChange,
  search, onSearch,
  sort, onSort,
  filterPriority, onFilterPriority,
  filterStatus, onFilterStatus,
  onAddTask,
}) {
  const [filterOpen, setFilterOpen] = useState(false)

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <TaskViewSwitcher active={view} onChange={onViewChange} />
        <div className="flex-1 min-w-0" />

        {/* Search */}
        <div className="relative">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
          <input
            type="search"
            aria-label="Search tasks"
            placeholder="Search tasks…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:border-[#4f6ef7] w-40 lg:w-56"
          />
        </div>

        {/* Filter toggle */}
        <Button
          variant={filterOpen ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setFilterOpen((v) => !v)}
          aria-expanded={filterOpen}
          aria-controls="task-filters"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L13 10.414V17a1 1 0 01-.553.894l-4 2A1 1 0 017 19v-8.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
          </svg>
          Filter
        </Button>

        {/* Sort */}
        <div className="flex items-center gap-1.5">
          <label htmlFor="task-sort" className="text-xs text-neutral-500 dark:text-neutral-400 hidden sm:block">Sort:</label>
          <select
            id="task-sort"
            value={sort}
            onChange={(e) => onSort(e.target.value)}
            className="text-xs py-1.5 px-2.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 focus:outline-none focus:border-[#4f6ef7]"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <Button size="sm" onClick={onAddTask}>
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add task
        </Button>
      </div>

      {/* Filters panel */}
      {filterOpen && (
        <div id="task-filters" className="flex flex-wrap gap-4 px-3 py-2.5 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg border border-neutral-200 dark:border-neutral-700">
          <fieldset>
            <legend className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-1.5">Priority</legend>
            <div className="flex flex-wrap gap-1.5">
              {PRIORITY_FILTERS.map((p) => (
                <button
                  key={p}
                  onClick={() => onFilterPriority(p)}
                  className={`px-2 py-0.5 rounded-full text-xs font-medium border transition-colors ${
                    filterPriority === p
                      ? 'bg-[#4f6ef7] border-[#4f6ef7] text-white'
                      : 'border-neutral-200 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-[#4f6ef7] hover:text-[#4f6ef7]'
                  }`}
                  aria-pressed={filterPriority === p}
                >
                  {p}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-1.5">Status</legend>
            <div className="flex flex-wrap gap-1.5">
              {STATUS_FILTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => onFilterStatus(s)}
                  className={`px-2 py-0.5 rounded-full text-xs font-medium border transition-colors ${
                    filterStatus === s
                      ? 'bg-[#4f6ef7] border-[#4f6ef7] text-white'
                      : 'border-neutral-200 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 hover:border-[#4f6ef7] hover:text-[#4f6ef7]'
                  }`}
                  aria-pressed={filterStatus === s}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      )}
    </div>
  )
}
