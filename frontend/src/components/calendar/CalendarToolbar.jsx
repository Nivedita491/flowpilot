import Button from '../ui/Button'

export default function CalendarToolbar({ weekLabel, onPrev, onNext, onToday, view, onViewChange, onSchedule }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Week navigation */}
      <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" onClick={onPrev} aria-label="Previous week">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </Button>
        <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 min-w-[11rem] text-center px-1">
          {weekLabel}
        </span>
        <Button variant="outline" size="sm" onClick={onNext} aria-label="Next week">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </Button>
        <Button variant="outline" size="sm" onClick={onToday} className="ml-1">Today</Button>
      </div>

      <div className="flex-1" />

      {/* View switch */}
      <div className="flex items-center gap-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg p-0.5" role="tablist" aria-label="Calendar views">
        {['Week', 'Agenda'].map((v) => (
          <button
            key={v}
            role="tab"
            aria-selected={view === v}
            onClick={() => onViewChange(v)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
              view === v
                ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 shadow-sm'
                : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      <Button size="sm" onClick={onSchedule}>
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
          <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
        </svg>
        Schedule task
      </Button>
    </div>
  )
}
