const TABS = ['Overview', 'Summary', 'Action Items', 'Key Insights', 'Ask Document']

export default function DocumentTabs({ active, onChange, actionCount }) {
  return (
    <div
      role="tablist"
      aria-label="Document sections"
      className="flex gap-0.5 border-b border-neutral-200 dark:border-neutral-700 overflow-x-auto scrollbar-none"
    >
      {TABS.map((tab) => {
        const isActive = active === tab
        let badge = null
        if (tab === 'Action Items' && actionCount > 0) badge = actionCount

        return (
          <button
            key={tab}
            role="tab"
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.replace(/\s+/g, '-')}`}
            id={`tab-${tab.replace(/\s+/g, '-')}`}
            onClick={() => onChange(tab)}
            className={`relative flex items-center gap-1.5 whitespace-nowrap px-3 py-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] focus-visible:rounded-t-lg ${
              isActive
                ? 'text-[#4f6ef7] border-b-2 border-[#4f6ef7] -mb-px'
                : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
            }`}
          >
            {tab}
            {badge !== null && (
              <span className="px-1.5 py-0.5 text-xs rounded-full bg-[#4f6ef7] text-white leading-none">
                {badge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
