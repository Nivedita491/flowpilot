import { DATE_RANGES } from '../../data/analyticsData'

export default function AnalyticsToolbar({
  range, onRange,
  comparison, onComparison,
  onExport, onRefresh,
  refreshing,
}) {
  return (
    <div className="flex flex-wrap gap-2 items-center justify-between">
      <div className="flex flex-wrap items-center gap-2">
        {/* Date range */}
        <div role="group" aria-label="Date range" className="flex rounded-lg border border-neutral-200 dark:border-neutral-700 overflow-hidden text-xs">
          {DATE_RANGES.map((r) => (
            <button
              key={r}
              onClick={() => onRange(r)}
              aria-pressed={range === r}
              className={`px-3 py-2 font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4f6ef7] ${
                range === r
                  ? 'bg-[#4f6ef7] text-white'
                  : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Comparison toggle */}
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <div className="relative">
            <input
              type="checkbox"
              checked={comparison}
              onChange={(e) => onComparison(e.target.checked)}
              className="sr-only peer"
              aria-label="Compare with previous period"
            />
            <div className="w-8 h-4 rounded-full bg-neutral-200 dark:bg-neutral-700 peer-checked:bg-[#4f6ef7] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#4f6ef7] peer-focus-visible:ring-offset-1" />
            <div className="absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" aria-hidden="true" />
          </div>
          <span className="text-xs text-neutral-600 dark:text-neutral-400">Compare period</span>
        </label>
      </div>

      <div className="flex items-center gap-2">
        {/* Refresh */}
        <button
          onClick={onRefresh}
          aria-label="Refresh analytics"
          className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
        >
          <svg className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/>
            <path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>
          </svg>
        </button>

        {/* Export */}
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Export report
        </button>
      </div>
    </div>
  )
}
