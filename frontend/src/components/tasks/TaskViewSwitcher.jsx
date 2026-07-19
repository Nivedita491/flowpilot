const views = ['List', 'Board', 'My Day']

export default function TaskViewSwitcher({ active, onChange }) {
  return (
    <div className="flex items-center gap-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg p-0.5" role="tablist" aria-label="Task views">
      {views.map((v) => (
        <button
          key={v}
          role="tab"
          aria-selected={active === v}
          onClick={() => onChange(v)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
            active === v
              ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 shadow-sm'
              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
          }`}
        >
          {v}
        </button>
      ))}
    </div>
  )
}
