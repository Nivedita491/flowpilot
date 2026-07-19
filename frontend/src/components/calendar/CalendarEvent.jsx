import { CATEGORY_COLORS } from '../../data/calendarData'

export default function CalendarEvent({ event, onClick, style }) {
  const colors = CATEGORY_COLORS[event.category] || CATEGORY_COLORS.Meeting
  return (
    <button
      onClick={() => onClick(event)}
      aria-label={`${event.title}, ${event.startTime}–${event.endTime}`}
      className={`absolute left-0.5 right-0.5 rounded-md px-1.5 py-1 text-left border ${colors.bg} ${colors.text} ${colors.border} hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] transition-opacity overflow-hidden`}
      style={style}
    >
      {event.conflict && (
        <span className="absolute top-0.5 right-0.5" title="Scheduling conflict" aria-label="Conflict">
          <svg viewBox="0 0 12 12" fill="currentColor" className="w-2.5 h-2.5 text-red-500">
            <path fillRule="evenodd" d="M5.117 1.826C5.458 1.226 6.542 1.226 6.883 1.826l4.2 7.474C11.422 9.898 10.878 10.8 10.2 10.8H1.8c-.678 0-1.222-.902-.883-1.5l4.2-7.474zM6 4.5a.5.5 0 00-1 0v2a.5.5 0 001 0v-2zm-.5 4a.5.5 0 110 1 .5.5 0 010-1z" clipRule="evenodd" />
          </svg>
        </span>
      )}
      <p className="text-[10px] font-semibold leading-tight truncate">{event.title}</p>
      <p className="text-[10px] opacity-80 leading-tight hidden sm:block">{event.startTime}–{event.endTime}</p>
    </button>
  )
}
