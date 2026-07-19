import { NavLink } from 'react-router-dom'
import { PATHS } from '../../routes/paths'

const navItems = [
  { label: 'Dashboard', path: PATHS.DASHBOARD },
  { label: 'Tasks', path: PATHS.TASKS },
  { label: 'Calendar', path: PATHS.CALENDAR },
  { label: 'Documents', path: PATHS.DOCUMENTS },
  { label: 'Analytics', path: PATHS.ANALYTICS },
  { label: 'Settings', path: PATHS.SETTINGS },
]

export default function MobileSidebar({ open, onClose, onAssistantOpen }) {
  return (
    <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <aside
        className={`absolute left-0 top-0 h-full w-64 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex flex-col transition-transform duration-300 ease-out ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-4 h-14 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#4f6ef7] flex items-center justify-center">
              <span className="text-white text-xs font-bold">F</span>
            </div>
            <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">FlowPilot</span>
          </div>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 text-xl leading-none">&times;</button>
        </div>

        <nav className="flex-1 py-3 space-y-0.5 px-2 overflow-y-auto scrollbar-thin">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === PATHS.DASHBOARD}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-[#4f6ef7]/10 text-[#4f6ef7] font-medium'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="py-3 px-2 border-t border-neutral-200 dark:border-neutral-800 space-y-0.5">
          <button
            onClick={() => { onClose(); onAssistantOpen(); }}
            className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            AI Assistant
          </button>
          <button className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
            Workflows
          </button>
          <button className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
            Help
          </button>
        </div>
      </aside>
    </div>
  )
}
