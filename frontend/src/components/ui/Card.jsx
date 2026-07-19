export default function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
