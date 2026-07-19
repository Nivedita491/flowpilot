import { useState, useId } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { EVENT_CATEGORIES } from '../../data/calendarData'

const PRIORITIES = ['urgent', 'high', 'medium', 'low']
const EMPTY = { title: '', date: '', startTime: '09:00', endTime: '10:00', category: 'Meeting', priority: 'medium', description: '' }

function timeToMin(t) {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

export default function ScheduleEventModal({ open, onClose, onSave, existingEvents }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [conflictWarning, setConflictWarning] = useState(null)
  const [forceCreate, setForceCreate] = useState(false)
  const uid = useId()

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }))
    setConflictWarning(null)
    setForceCreate(false)
  }

  const detectConflict = (f) => {
    const newStart = timeToMin(f.startTime)
    const newEnd = timeToMin(f.endTime)
    return existingEvents.find((ev) => {
      if (ev.date !== f.date) return false
      const evStart = timeToMin(ev.startTime)
      const evEnd = timeToMin(ev.endTime)
      return newStart < evEnd && newEnd > evStart
    })
  }

  const validate = (f) => {
    const e = {}
    if (!f.title.trim()) e.title = 'Title is required.'
    if (!f.date) e.date = 'Date is required.'
    if (timeToMin(f.endTime) <= timeToMin(f.startTime)) e.endTime = 'End time must be after start time.'
    return e
  }

  const handleSave = () => {
    const e = validate(form)
    if (Object.keys(e).length) { setErrors(e); return }

    if (!forceCreate) {
      const conflict = detectConflict(form)
      if (conflict) {
        setConflictWarning(`This overlaps with "${conflict.title}" (${conflict.startTime}–${conflict.endTime}).`)
        return
      }
    }

    onSave({
      ...form,
      id: `ev-${Date.now()}`,
      conflict: !!detectConflict(form),
    })
    setForm(EMPTY)
    setErrors({})
    setConflictWarning(null)
    setForceCreate(false)
    onClose()
  }

  const inputCls = 'w-full text-xs px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:border-[#4f6ef7]'

  const field = (label, key, input, required) => (
    <div>
      <label htmlFor={`${uid}-${key}`} className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5" aria-hidden>*</span>}
      </label>
      {input}
      {errors[key] && <p role="alert" aria-live="polite" className="mt-1 text-[11px] text-red-500">{errors[key]}</p>}
    </div>
  )

  return (
    <Modal open={open} onClose={onClose} title="Schedule task / event">
      <div className="space-y-3">
        {field('Title', 'title',
          <input id={`${uid}-title`} type="text" value={form.title} onChange={(e) => set('title', e.target.value)}
            placeholder="Event title" className={`${inputCls} ${errors.title ? 'border-red-400' : ''}`} aria-required="true" />, true
        )}

        {field('Date', 'date',
          <input id={`${uid}-date`} type="date" value={form.date} onChange={(e) => set('date', e.target.value)}
            className={`${inputCls} ${errors.date ? 'border-red-400' : ''}`} aria-required="true" />, true
        )}

        <div className="grid grid-cols-2 gap-3">
          {field('Start time', 'startTime',
            <input id={`${uid}-startTime`} type="time" value={form.startTime} onChange={(e) => set('startTime', e.target.value)} className={inputCls} />
          )}
          {field('End time', 'endTime',
            <input id={`${uid}-endTime`} type="time" value={form.endTime} onChange={(e) => set('endTime', e.target.value)}
              className={`${inputCls} ${errors.endTime ? 'border-red-400' : ''}`} />
          )}
          {field('Category', 'category',
            <select id={`${uid}-category`} value={form.category} onChange={(e) => set('category', e.target.value)} className={inputCls}>
              {EVENT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          )}
          {field('Priority', 'priority',
            <select id={`${uid}-priority`} value={form.priority} onChange={(e) => set('priority', e.target.value)} className={inputCls}>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          )}
        </div>

        {field('Description', 'description',
          <textarea id={`${uid}-description`} value={form.description} onChange={(e) => set('description', e.target.value)}
            placeholder="Optional description" rows={2} className={inputCls} />
        )}

        {/* Conflict warning */}
        {conflictWarning && (
          <div role="alert" aria-live="assertive" className="px-3 py-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
            <p className="text-xs text-amber-700 dark:text-amber-400 font-medium mb-1">⚠ Scheduling conflict</p>
            <p className="text-[11px] text-amber-600 dark:text-amber-500">{conflictWarning}</p>
            <button
              className="mt-2 text-xs text-amber-700 dark:text-amber-400 underline hover:no-underline"
              onClick={() => setForceCreate(true)}
            >
              Create anyway
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
        <Button variant="outline" size="sm" onClick={onClose}>Cancel</Button>
        <Button size="sm" onClick={handleSave}>{forceCreate ? 'Create with conflict' : 'Create event'}</Button>
      </div>
    </Modal>
  )
}
