import CalendarEvent from './CalendarEvent'

const HOUR_START = 7
const HOUR_END = 20
const TOTAL_HOURS = HOUR_END - HOUR_START
const CELL_HEIGHT = 56 // px per hour

function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

function eventStyle(startTime, endTime) {
  const startMin = timeToMinutes(startTime) - HOUR_START * 60
  const endMin = timeToMinutes(endTime) - HOUR_START * 60
  const top = (startMin / 60) * CELL_HEIGHT
  const height = Math.max(((endMin - startMin) / 60) * CELL_HEIGHT, 20)
  return { top: `${top}px`, height: `${height}px` }
}

function getWeekDays(weekStart) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart)
    d.setDate(d.getDate() + i)
    return d
  })
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function WeekCalendar({ weekStart, events, onEventClick }) {
  const days = getWeekDays(weekStart)
  const today = new Date().toISOString().slice(0, 10)
  const hours = Array.from({ length: TOTAL_HOURS }, (_, i) => HOUR_START + i)

  return (
    <div className="overflow-x-auto -mx-1 px-1">
      {/* Day headers */}
      <div className="flex" style={{ paddingLeft: '3rem' }}>
        {days.map((day, i) => {
          const iso = day.toISOString().slice(0, 10)
          const isToday = iso === today
          return (
            <div
              key={i}
              className={`flex-1 min-w-[5rem] text-center py-2 border-b border-neutral-200 dark:border-neutral-800 ${isToday ? 'bg-[#4f6ef7]/5' : ''}`}
            >
              <p className="text-[10px] text-neutral-400 uppercase tracking-wide">{DAYS[i]}</p>
              <p className={`text-sm font-semibold mt-0.5 w-7 h-7 mx-auto flex items-center justify-center rounded-full ${
                isToday ? 'bg-[#4f6ef7] text-white' : 'text-neutral-700 dark:text-neutral-300'
              }`}>
                {day.getDate()}
              </p>
            </div>
          )
        })}
      </div>

      {/* Grid */}
      <div className="flex" style={{ height: `${TOTAL_HOURS * CELL_HEIGHT}px` }}>
        {/* Hour labels */}
        <div className="w-12 shrink-0 relative">
          {hours.map((h) => (
            <div
              key={h}
              className="absolute w-full text-right pr-2 text-[10px] text-neutral-400"
              style={{ top: `${(h - HOUR_START) * CELL_HEIGHT - 6}px` }}
            >
              {h === 12 ? '12 PM' : h > 12 ? `${h - 12} PM` : `${h} AM`}
            </div>
          ))}
        </div>

        {/* Day columns */}
        {days.map((day, i) => {
          const iso = day.toISOString().slice(0, 10)
          const isToday = iso === today
          const dayEvents = events.filter((e) => e.date === iso)

          return (
            <div
              key={i}
              className={`flex-1 min-w-[5rem] relative border-l border-neutral-200 dark:border-neutral-800 ${isToday ? 'bg-[#4f6ef7]/5' : ''}`}
            >
              {/* Hour grid lines */}
              {hours.map((h) => (
                <div
                  key={h}
                  className="absolute w-full border-t border-neutral-100 dark:border-neutral-800/60"
                  style={{ top: `${(h - HOUR_START) * CELL_HEIGHT}px` }}
                />
              ))}
              {/* Events */}
              {dayEvents.map((ev) => (
                <CalendarEvent
                  key={ev.id}
                  event={ev}
                  onClick={onEventClick}
                  style={eventStyle(ev.startTime, ev.endTime)}
                />
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
