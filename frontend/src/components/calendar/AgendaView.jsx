import { useState } from 'react'
import Badge from '../ui/Badge'
import { CATEGORY_COLORS } from '../../data/calendarData'

function groupByDate(events) {
  const map = {}
  events.forEach((ev) => {
    if (!map[ev.date]) map[ev.date] = []
    map[ev.date].push(ev)
  })
  return Object.entries(map).sort(([a], [b]) => a.localeCompare(b))
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

export default function AgendaView({ events, onEventClick, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(null)
  const grouped = groupByDate(events)
  const today = new Date().toISOString().slice(0, 10)

  if (grouped.length === 0) {
    return <p className="text-sm text-neutral-400 text-center py-12">No events in this week.</p>
  }

  return (
    <div className="space-y-6">
      {grouped.map(([date, dayEvents]) => (
        <div key={date}>
          <div className="flex items-center gap-2 mb-2">
            <h3 className={`text-xs font-semibold ${date === today ? 'text-[#4f6ef7]' : 'text-neutral-500 dark:text-neutral-400'}`}>
              {formatDate(date)}{date === today && ' — Today'}
            </h3>
            <div className="flex-1 h-px bg-neutral-100 dark:bg-neutral-800" />
          </div>
          <div className="space-y-1.5">
            {dayEvents.sort((a, b) => a.startTime.localeCompare(b.startTime)).map((ev) => {
              const colors = CATEGORY_COLORS[ev.category] || CATEGORY_COLORS.Meeting
              const startH = parseInt(ev.startTime)
              const endH = parseInt(ev.endTime)
              const durMin = (endH - startH) * 60 + (parseInt(ev.endTime.split(':')[1]) - parseInt(ev.startTime.split(':')[1]))
              return (
                <div
                  key={ev.id}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border ${ev.conflict ? 'border-red-200 dark:border-red-900 bg-red-50/40 dark:bg-red-950/20' : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900'} cursor-pointer hover:border-[#4f6ef7]/40 transition-colors group`}
                  onClick={() => onEventClick(ev)}
                >
                  <span className={`shrink-0 w-1 h-8 rounded-full ${colors.border.replace('border-', 'bg-')}`} />
                  <div className="w-20 shrink-0">
                    <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">{ev.startTime} – {ev.endTime}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200 truncate">{ev.title}</p>
                      {ev.conflict && (
                        <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 text-red-500 shrink-0" aria-label="Conflict">
                          <path fillRule="evenodd" d="M6.95 1.52C7.31.84 8.69.84 9.05 1.52l5.6 9.97C15.01 12.18 14.39 13 13.6 13H2.4c-.79 0-1.41-.82-1.05-1.51l5.6-9.97zM8 5a.75.75 0 01.75.75v2.5a.75.75 0 01-1.5 0v-2.5A.75.75 0 018 5zm0 7a.75.75 0 110-1.5.75.75 0 010 1.5z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <p className="text-[11px] text-neutral-400">{durMin}m</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge label={ev.category} variant={ev.category} />
                    {ev.priority && <Badge label={ev.priority} variant={ev.priority} />}
                  </div>
                  {/* More actions */}
                  <div className="relative" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => setMenuOpen(menuOpen === ev.id ? null : ev.id)}
                      aria-label="More actions"
                      className="opacity-0 group-hover:opacity-100 focus:opacity-100 w-6 h-6 flex items-center justify-center rounded text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zm4 2a2 2 0 100-4 2 2 0 000 4z" />
                      </svg>
                    </button>
                    {menuOpen === ev.id && (
                      <div className="absolute right-0 top-full mt-1 z-20 w-32 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-lg py-1 text-xs">
                        <button className="w-full text-left px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                          onClick={() => { setMenuOpen(null); onEventClick(ev) }}>View details</button>
                        <button className="w-full text-left px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-red-500"
                          onClick={() => { setMenuOpen(null); onDelete(ev.id) }}>Delete</button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
