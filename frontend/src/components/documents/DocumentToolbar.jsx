import { useState } from 'react'

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'size', label: 'Size' },
]

const TYPE_OPTIONS = ['All', 'PDF', 'DOCX', 'TXT', 'Transcript', 'Notes']
const STATUS_OPTIONS = ['All', 'Processing', 'Ready', 'Summarized', 'Error']

export default function DocumentToolbar({
  search, onSearch,
  sort, onSort,
  filterType, onFilterType,
  filterStatus, onFilterStatus,
  viewMode, onViewMode,
  onUpload,
}) {
  const [filterOpen, setFilterOpen] = useState(false)

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-0">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="search"
            placeholder="Search documents…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="Search documents"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Filter toggle */}
          <button
            onClick={() => setFilterOpen((o) => !o)}
            aria-expanded={filterOpen}
            aria-label="Toggle filters"
            className={`flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
              filterOpen
                ? 'bg-[#4f6ef7] text-white border-[#4f6ef7]'
                : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
            </svg>
            Filter
          </button>

          {/* Sort */}
          <div className="relative">
            <label htmlFor="doc-sort" className="sr-only">Sort documents</label>
            <select
              id="doc-sort"
              value={sort}
              onChange={(e) => onSort(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-700 dark:text-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </div>

          {/* View mode */}
          <div role="group" aria-label="View mode" className="flex rounded-lg border border-neutral-200 dark:border-neutral-700 overflow-hidden">
            {[['Grid', 'M3 3h7v7H3zm0 11h7v7H3zm11-11h7v7h-7zm0 11h7v7h-7z'], ['List', 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01']].map(([mode, d]) => (
              <button
                key={mode}
                onClick={() => onViewMode(mode)}
                aria-label={`${mode} view`}
                aria-pressed={viewMode === mode}
                className={`p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4f6ef7] ${
                  viewMode === mode
                    ? 'bg-[#4f6ef7] text-white'
                    : 'bg-white dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={d}/>
                </svg>
              </button>
            ))}
          </div>

          {/* Upload */}
          <button
            onClick={onUpload}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-[#4f6ef7] text-white hover:bg-[#3b5bdb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] focus-visible:ring-offset-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Upload
          </button>
        </div>
      </div>

      {/* Filter panel */}
      {filterOpen && (
        <div className="flex flex-wrap gap-4 p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg border border-neutral-200 dark:border-neutral-700">
          <div>
            <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5">File type</label>
            <div className="flex flex-wrap gap-1">
              {TYPE_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => onFilterType(t)}
                  className={`px-2.5 py-1 text-xs rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
                    filterType === t
                      ? 'bg-[#4f6ef7] text-white border-[#4f6ef7]'
                      : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700 hover:border-[#4f6ef7]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5">Status</label>
            <div className="flex flex-wrap gap-1">
              {STATUS_OPTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => onFilterStatus(s)}
                  className={`px-2.5 py-1 text-xs rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
                    filterStatus === s
                      ? 'bg-[#4f6ef7] text-white border-[#4f6ef7]'
                      : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700 hover:border-[#4f6ef7]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
