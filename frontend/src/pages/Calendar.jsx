import { useState, useMemo } from 'react'
import CalendarToolbar from '../components/calendar/CalendarToolbar'
import WeekCalendar from '../components/calendar/WeekCalendar'
import AgendaView from '../components/calendar/AgendaView'
import SmartSchedulingPanel from '../components/calendar/SmartSchedulingPanel'
import ScheduleEventModal from '../components/calendar/ScheduleEventModal'
import EventDetailsDrawer from '../components/calendar/EventDetailsDrawer'
import { initialEvents, unscheduledTasks } from '../data/calendarData'

// Monday of the week containing a given date
function getMondayOf(date) {
  const d = new Date(date)
  const day = d.getDay() // 0=Sun
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  d.setHours(0, 0, 0, 0)
  return d
}

function formatWeekLabel(monday) {
  const sunday = new Date(monday)
  sunday.setDate(sunday.getDate() + 6)
  const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return `${fmt(monday)} – ${fmt(sunday)}, ${monday.getFullYear()}`
}

function getWeekDates(monday) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(d.getDate() + i)
    return d.toISOString().slice(0, 10)
  })
}

export default function Calendar() {
  const [weekStart, setWeekStart] = useState(() => getMondayOf(new Date()))
  const [calView, setCalView] = useState('Week')
  const [events, setEvents] = useState(initialEvents)
  const [unscheduled, setUnscheduled] = useState(unscheduledTasks)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [rescheduleEvent, setRescheduleEvent] = useState(null)

  const weekDates = useMemo(() => getWeekDates(weekStart), [weekStart])

  const weekEvents = useMemo(
    () => events.filter((e) => weekDates.includes(e.date)),
    [events, weekDates]
  )

  const prevWeek = () => setWeekStart((d) => { const nd = new Date(d); nd.setDate(nd.getDate() - 7); return nd })
  const nextWeek = () => setWeekStart((d) => { const nd = new Date(d); nd.setDate(nd.getDate() + 7); return nd })
  const goToday = () => setWeekStart(getMondayOf(new Date()))

  const addEvent = (ev) => setEvents((prev) => [...prev, ev])

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id))
    if (selectedEvent?.id === id) setSelectedEvent(null)
  }

  const autoSchedule = (newEvents) => {
    setEvents((prev) => {
      // Remove any previously auto-scheduled events to allow re-scheduling
      const cleaned = prev.filter((e) => !e.id.startsWith('auto-'))
      return [...cleaned, ...newEvents]
    })
    // Mark scheduled tasks as no longer unscheduled
    const scheduledIds = new Set(newEvents.map((e) => e.id.replace('auto-', '')))
    setUnscheduled((prev) => prev.filter((t) => !scheduledIds.has(t.id)))
  }

  const handleReschedule = (ev) => {
    setSelectedEvent(null)
    setRescheduleEvent(ev)
    setScheduleOpen(true)
  }

  const conflictCount = weekEvents.filter((e) => e.conflict).length

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Calendar</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
          {weekEvents.length} events this week{conflictCount > 0 && ` · `}
          {conflictCount > 0 && <span className="text-red-500 font-medium">{conflictCount} conflict{conflictCount > 1 ? 's' : ''}</span>}
        </p>
      </div>

      <CalendarToolbar
        weekLabel={formatWeekLabel(weekStart)}
        onPrev={prevWeek}
        onNext={nextWeek}
        onToday={goToday}
        view={calView}
        onViewChange={setCalView}
        onSchedule={() => { setRescheduleEvent(null); setScheduleOpen(true) }}
      />

      <div className="flex flex-col lg:flex-row gap-4 items-start">
        {/* Main calendar area */}
        <div className="flex-1 min-w-0 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 overflow-hidden">
          {calView === 'Week' ? (
            <WeekCalendar
              weekStart={weekStart}
              events={weekEvents}
              onEventClick={setSelectedEvent}
            />
          ) : (
            <AgendaView
              events={weekEvents}
              onEventClick={setSelectedEvent}
              onDelete={deleteEvent}
            />
          )}
        </div>

        {/* Smart scheduling panel */}
        <div className="w-full lg:w-72 shrink-0">
          <SmartSchedulingPanel
            events={weekEvents}
            weekDates={weekDates}
            unscheduled={unscheduled}
            onAutoSchedule={autoSchedule}
          />
        </div>
      </div>

      {/* Schedule event modal */}
      <ScheduleEventModal
        open={scheduleOpen}
        onClose={() => { setScheduleOpen(false); setRescheduleEvent(null) }}
        onSave={addEvent}
        existingEvents={events}
        initial={rescheduleEvent}
      />

      {/* Event details drawer */}
      <EventDetailsDrawer
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onDelete={deleteEvent}
        onReschedule={handleReschedule}
      />
    </div>
  )
}
