export function SettingsRow({ label, description, children, htmlFor }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
      <div className="sm:w-64 shrink-0">
        {htmlFor ? (
          <label htmlFor={htmlFor} className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 cursor-pointer">
            {label}
          </label>
        ) : (
          <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">{label}</p>
        )}
        {description && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 leading-relaxed">{description}</p>
        )}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  )
}

export function Toggle({ id, checked, onChange, label }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer select-none w-fit" aria-label={label}>
      <div className="relative">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
          aria-checked={checked}
        />
        <div className="w-9 h-5 rounded-full bg-neutral-200 dark:bg-neutral-700 peer-checked:bg-[#4f6ef7] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#4f6ef7] peer-focus-visible:ring-offset-2" />
        <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" aria-hidden="true" />
      </div>
      {label && <span className="text-sm text-neutral-700 dark:text-neutral-300">{label}</span>}
    </label>
  )
}

export function Select({ id, value, onChange, options, className = '' }) {
  return (
    <div className="relative w-full sm:w-60">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none pl-3 pr-8 py-2 text-sm bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] cursor-pointer ${className}`}
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6"/>
      </svg>
    </div>
  )
}

export function TextInput({ id, value, onChange, placeholder, type = 'text', className = '' }) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full sm:w-72 px-3 py-2 text-sm bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${className}`}
    />
  )
}
