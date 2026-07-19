export default function ProgressBar({ value = 0, className = '' }) {
  const pct = Math.min(100, Math.max(0, value))
  return (
    <div className={`w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden ${className}`}>
      <div
        className="h-full bg-[#4f6ef7] rounded-full transition-all duration-500"
        style={{ width: `${pct}%` }}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  )
}
