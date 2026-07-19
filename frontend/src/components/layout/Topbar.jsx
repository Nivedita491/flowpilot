import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { PATHS } from '../../routes/paths'
import IconButton from '../ui/IconButton'
import Dropdown, { DropdownItem, DropdownSeparator } from '../ui/Dropdown'

const pageTitles = {
  [PATHS.DASHBOARD]: 'Dashboard',
  [PATHS.TASKS]: 'Tasks',
  [PATHS.CALENDAR]: 'Calendar',
  [PATHS.DOCUMENTS]: 'Documents',
  [PATHS.ANALYTICS]: 'Analytics',
  [PATHS.SETTINGS]: 'Settings',
}

const notifications = [
  { id: 1, text: 'Design review starts in 10 minutes', time: '9:50 AM', unread: true },
  { id: 2, text: 'Jordan completed the analytics report', time: '9:30 AM', unread: true },
  { id: 3, text: 'PR #214 is ready for review', time: '8:45 AM', unread: false },
]

export default function Topbar({ onMenuOpen, onCollapse, collapsed, darkMode, onToggleDark, onAssistantOpen }) {
  const location = useLocation()
  const title = pageTitles[location.pathname] || 'FlowPilot'
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <header className="h-14 flex items-center justify-between px-4 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle */}
        <IconButton label="Open menu" className="lg:hidden" onClick={onMenuOpen}>
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </IconButton>

        {/* Desktop sidebar collapse */}
        <IconButton label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className="hidden lg:inline-flex" onClick={onCollapse}>
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </IconButton>

        <h1 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</h1>
      </div>

      <div className="flex items-center gap-1">
        {/* AI Assistant button */}
        <button
          onClick={onAssistantOpen}
          className="hidden sm:inline-flex items-center gap-1.5 mr-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#4f6ef7]/10 text-[#4f6ef7] hover:bg-[#4f6ef7]/20 transition-colors"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zm0 16a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
          </svg>
          Ask FlowPilot
        </button>

        {/* Dark mode toggle */}
        <IconButton label="Toggle theme" onClick={onToggleDark}>
          {darkMode ? (
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </IconButton>

        {/* Notifications */}
        <Dropdown
          open={notifOpen}
          onClose={() => setNotifOpen(false)}
          align="right"
          trigger={
            <div className="relative">
              <IconButton label="Notifications" onClick={() => setNotifOpen((v) => !v)}>
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zm0 16a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
              </IconButton>
              {unreadCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#4f6ef7] text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                  {unreadCount}
                </span>
              )}
            </div>
          }
        >
          <div className="px-3 py-2 border-b border-neutral-100 dark:border-neutral-800">
            <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">Notifications</span>
          </div>
          {notifications.map((n) => (
            <div key={n.id} className={`px-3 py-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-800 cursor-pointer border-l-2 ${n.unread ? 'border-[#4f6ef7]' : 'border-transparent'}`}>
              <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-snug">{n.text}</p>
              <p className="text-[11px] text-neutral-400 mt-0.5">{n.time}</p>
            </div>
          ))}
          <DropdownSeparator />
          <DropdownItem className="text-center text-xs text-[#4f6ef7]">View all</DropdownItem>
        </Dropdown>

        {/* Profile */}
        <Dropdown
          open={profileOpen}
          onClose={() => setProfileOpen(false)}
          align="right"
          trigger={
            <button
              onClick={() => setProfileOpen((v) => !v)}
              className="flex items-center gap-2 ml-1 px-1.5 py-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-[#4f6ef7] flex items-center justify-center text-white text-xs font-semibold">
                A
              </div>
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-neutral-400">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          }
        >
          <div className="px-3 py-2.5 border-b border-neutral-100 dark:border-neutral-800">
            <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">Alex Morgan</p>
            <p className="text-[11px] text-neutral-400">alex@flowpilot.ai</p>
          </div>
          <DropdownItem>Profile</DropdownItem>
          <DropdownItem>Preferences</DropdownItem>
          <DropdownSeparator />
          <DropdownItem className="text-red-500">Sign out</DropdownItem>
        </Dropdown>
      </div>
    </header>
  )
}
