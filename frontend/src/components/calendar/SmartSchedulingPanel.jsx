import { useState } from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

function findAvailableSlots(events, weekDates) {
  const WORK_START = 9 * 60
  const WORK_END = 18 * 60
  const slots = []
  weekDates.forEach((iso) => {
    const dayEvents = events
      .filter((e) => e.date === iso)
      .map((e) => {
        const [sh, sm] = e.startTime.split(':').map(Number)
        const [eh, em] = e.endTime.split(':').map(Number)
        return { start: sh * 60 + sm, end: eh * 60 + em }
      })
      .sort((a, b) => a.start - b.start)

    let cursor = WORK_START
    dayEvents.forEach(({ start, end }) => {
      if (start > cursor + 29) {
        slots.push({ date: iso, startMin: cursor, endMin: start, durationMin: start - cursor })
      }
      cursor = Math.max(cursor, end)
    })
    if (cursor < WORK_END - 29) {
      slots.push({ date: iso, startMin: cursor, endMin: WORK_END, durationMin: WORK_END - cursor })
    }
  })
  return slots
}

function minToTime(m) {
  const h = Math.floor(m / 60)
  const min = m % 60
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`
}

export default function SmartSchedulingPanel({ events, weekDates, unscheduled, onAutoSchedule }) {
  const [explanation, setExplanation] = useState('')
  const [conflictCount] = useState(events.filter((e) => e.conflict).length)
  const totalEventMin = events.reduce((s, e) => {
    const [sh, sm] = e.startTime.split(':').map(Number)
    const [eh, em] = e.endTime.split(':').map(Number)
    return s + (eh * 60 + em) - (sh * 60 + sm)
  }, 0)

  const slots = findAvailableSlots(events, weekDates)
  const totalFreeMin = slots.reduce((s, sl) => s + sl.durationMin, 0)

  const handleAutoSchedule = () => {
    const available = findAvailableSlots(events, weekDates)
    const newEvents = []
    const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 }
    const sorted = [...unscheduled].sort((a, b) => (priorityOrder[a.priority] ?? 4) - (priorityOrder[b.priority] ?? 4))

    let slotIdx = 0
    let slotOffset = 0

    sorted.forEach((task) => {
      while (slotIdx < available.length) {
        const slot = available[slotIdx]
        const remaining = slot.durationMin - slotOffset
        if (remaining >= task.duration) {
          const startMin = slot.startMin + slotOffset
          const endMin = startMin + task.duration
          newEvents.push({
            id: `auto-${task.id}`,
            title: task.title,
            date: slot.date,
            startTime: minToTime(startMin),
            endTime: minToTime(endMin),
            category: 'Task',
            priority: task.priority,
            description: `Auto-scheduled from "${task.project}" tasks.`,
            conflict: false,
          })
          slotOffset += task.duration
          break
        } else {
          slotIdx++
          slotOffset = 0
        }
      }
    })

    onAutoSchedule(newEvents)
    setExplanation(
      `Scheduled ${newEvents.length} task(s) by priority (urgent → high → medium → low) into the earliest available time slots, avoiding all existing event blocks.`
    )
  }

  return (
    <Card className="space-y-4">
      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Smart Scheduling</h3>

      {/* Workload summary */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Scheduled', value: `${Math.floor(totalEventMin / 60)}h ${totalEventMin % 60}m` },
          { label: 'Free time', value: `${Math.floor(totalFreeMin / 60)}h ${totalFreeMin % 60}m` },
          { label: 'Conflicts', value: conflictCount, alert: conflictCount > 0 },
          { label: 'Unscheduled', value: unscheduled.length },
        ].map(({ label, value, alert }) => (
          <div key={label} className="bg-neutral-50 dark:bg-neutral-800/50 rounded-lg px-2.5 py-2">
            <p className="text-[11px] text-neutral-400 mb-0.5">{label}</p>
            <p className={`text-sm font-semibold ${alert ? 'text-red-500' : 'text-neutral-800 dark:text-neutral-100'}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Unscheduled tasks */}
      {unscheduled.length > 0 && (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400 mb-1.5">Unscheduled tasks</p>
          <ul className="space-y-1.5">
            {unscheduled.map((t) => (
              <li key={t.id} className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200 truncate">{t.title}</p>
                  <p className="text-[11px] text-neutral-400">{t.duration}m · {t.project}</p>
                </div>
                <Badge label={t.priority} variant={t.priority} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Available slots preview */}
      {slots.length > 0 && (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400 mb-1.5">Available slots (this week)</p>
          <ul className="space-y-1">
            {slots.slice(0, 4).map((s, i) => (
              <li key={i} className="flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 px-1">
                <span>{s.date}</span>
                <span>{minToTime(s.startMin)}–{minToTime(s.endMin)}</span>
                <span className="text-neutral-400">{s.durationMin}m free</span>
              </li>
            ))}
            {slots.length > 4 && <li className="text-[11px] text-neutral-400 px-1">+{slots.length - 4} more slots</li>}
          </ul>
        </div>
      )}

      {/* Auto-schedule button */}
      <Button
        size="sm"
        className="w-full"
        onClick={handleAutoSchedule}
        disabled={unscheduled.length === 0}
      >
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
          <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 8a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zm6-6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zm0 8a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
        Auto-schedule tasks
      </Button>

      {explanation && (
        <div className="px-3 py-2.5 rounded-lg bg-[#4f6ef7]/5 border border-[#4f6ef7]/20">
          <p className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-relaxed">{explanation}</p>
        </div>
      )}
    </Card>
  )
}
