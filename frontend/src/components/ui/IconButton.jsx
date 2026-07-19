export default function IconButton({ children, className = '', label, ...props }) {
  return (
    <button
      aria-label={label}
      className={`inline-flex items-center justify-center w-8 h-8 rounded-md text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
