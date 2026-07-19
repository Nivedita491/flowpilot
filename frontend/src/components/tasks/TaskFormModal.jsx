import { useState, useId } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { STATUSES, PRIORITIES, PROJECTS, ASSIGNEES } from '../../data/tasksData'

const EMPTY = {
  title: '', description: '', project: 'Product', assignee: 'a1',
  priority: 'medium', status: 'To Do', due: '', duration: 30, tags: '',
}

export default function TaskFormModal({ open, onClose, onSave, initial }) {
  const [form, setForm] = useState(initial || EMPTY)
  const [errors, setErrors] = useState({})
  const uid = useId()

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required.'
    if (form.due && isNaN(Date.parse(form.due))) e.due = 'Invalid date.'
    return e
  }

  const handleSave = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    onSave({
      ...form,
      id: initial?.id || `task-${Date.now()}`,
      tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
      duration: Number(form.duration) || 30,
      done: initial?.done ?? false,
    })
    setForm(EMPTY)
    setErrors({})
    onClose()
  }

  const field = (label, key, input) => (
    <div>
      <label htmlFor={`${uid}-${key}`} className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1">
        {label}{key === 'title' && <span className="text-red-500 ml-0.5" aria-hidden>*</span>}
      </label>
      {input}
      {errors[key] && (
        <p role="alert" aria-live="polite" className="mt-1 text-[11px] text-red-500">{errors[key]}</p>
      )}
    </div>
  )

  const inputCls = 'w-full text-xs px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:border-[#4f6ef7]'

  return (
    <Modal open={open} onClose={onClose} title={initial?.id ? 'Edit task' : 'Add task'}>
      <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
        {field('Title', 'title',
          <input id={`${uid}-title`} type="text" value={form.title} onChange={(e) => set('title', e.target.value)}
            placeholder="Task title" className={`${inputCls} ${errors.title ? 'border-red-400' : ''}`} aria-required="true" />
        )}
        {field('Description', 'description',
          <textarea id={`${uid}-description`} value={form.description} onChange={(e) => set('description', e.target.value)}
            placeholder="Optional description" rows={2} className={inputCls} />
        )}

        <div className="grid grid-cols-2 gap-3">
          {field('Project', 'project',
            <select id={`${uid}-project`} value={form.project} onChange={(e) => set('project', e.target.value)} className={inputCls}>
              {PROJECTS.map((p) => <option key={p}>{p}</option>)}
            </select>
          )}
          {field('Assignee', 'assignee',
            <select id={`${uid}-assignee`} value={form.assignee} onChange={(e) => set('assignee', e.target.value)} className={inputCls}>
              {ASSIGNEES.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          )}
          {field('Priority', 'priority',
            <select id={`${uid}-priority`} value={form.priority} onChange={(e) => set('priority', e.target.value)} className={inputCls}>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          )}
          {field('Status', 'status',
            <select id={`${uid}-status`} value={form.status} onChange={(e) => set('status', e.target.value)} className={inputCls}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          )}
          {field('Due date', 'due',
            <input id={`${uid}-due`} type="date" value={form.due} onChange={(e) => set('due', e.target.value)}
              className={`${inputCls} ${errors.due ? 'border-red-400' : ''}`} />
          )}
          {field('Duration (min)', 'duration',
            <input id={`${uid}-duration`} type="number" min={5} step={5} value={form.duration}
              onChange={(e) => set('duration', e.target.value)} className={inputCls} />
          )}
        </div>

        {field('Tags (comma-separated)', 'tags',
          <input id={`${uid}-tags`} type="text" value={form.tags} onChange={(e) => set('tags', e.target.value)}
            placeholder="e.g. design, roadmap" className={inputCls} />
        )}
      </div>

      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
        <Button variant="outline" size="sm" onClick={onClose}>Cancel</Button>
        <Button size="sm" onClick={handleSave}>{initial?.id ? 'Save changes' : 'Create task'}</Button>
      </div>
    </Modal>
  )
}
