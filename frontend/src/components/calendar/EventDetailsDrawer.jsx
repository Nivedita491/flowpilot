import Drawer from '../ui/Drawer'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { CATEGORY_COLORS } from '../../data/calendarData'

function duration(startTime, endTime) {
  const [sh, sm] = startTime.split(':').map(Number)
  const [eh, em] = endTime.split(':').map(Number)
  const min = (eh * 60 + em) - (sh * 60 + sm)
  return `${Math.floor(min / 60) > 0 ? Math.floor(min / 60) + 'h ' : ''}${min % 60 > 0 ? (min % 60) + 'm' : ''}`.trim()
}

export default function EventDetailsDrawer({ event, onClose, onDelete, onReschedule }) {
  if (!event) return null
  const colors = CATEGORY_COLORS[event.category] || CATEGORY_COLORS.Meeting

  return (
    <Drawer open={!!event} onClose={onClose} side="right" title="Event details" width="w-96">
      <div className="space-y-4">
        {/* Title + category stripe */}
        <div className={`rounded-xl px-3 py-3 border ${colors.bg} ${colors.border}`}>
          <p className={`text-sm font-semibold ${colors.text}`}>{event.title}</p>
          <p className={`text-[11px] mt-0.5 ${colors.text} opacity-80`}>{event.category}</p>
        </div>

        {event.conflict && (
          <div role="alert" className="flex items-start gap-2 px-3 py-2.5 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-red-500 shrink-0 mt-0.5">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-red-600 dark:text-red-400">This event has a scheduling conflict with another event.</p>
          </div>
        )}

        {/* Meta */}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
          {[
            ['Date', event.date],
            ['Duration', duration(event.startTime, event.endTime)],
            ['Start', event.startTime],
            ['End', event.endTime],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-neutral-400 dark:text-neutral-500">{label}</dt>
              <dd className="font-medium text-neutral-800 dark:text-neutral-200 mt-0.5">{value}</dd>
            </div>
          ))}
        </dl>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5">
          <Badge label={event.category} variant={event.category} />
          {event.priority && <Badge label={event.priority} variant={event.priority} />}
          {event.recurring && <Badge label="Recurring" variant="default" />}
        </div>

        {/* Description */}
        {event.description && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400 mb-1">Description</p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">{event.description}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
          <Button size="sm" variant="outline" className="flex-1" onClick={() => onReschedule(event)}>Reschedule</Button>
          <Button size="sm" variant="danger" className="flex-1" onClick={() => { onDelete(event.id); onClose() }}>Delete</Button>
        </div>
      </div>
    </Drawer>
  )
}
