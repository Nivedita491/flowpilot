const colors = {
  high: 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400',
  medium: 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400',
  low: 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400',
  Meeting: 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
  Focus: 'bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400',
  Task: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400',
  conflict: 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400',
  upcoming: 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400',
  default: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300',
}

export default function Badge({ label, variant = 'default', className = '' }) {
  const cls = colors[variant] || colors.default
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${cls} ${className}`}>
      {label}
    </span>
  )
}
