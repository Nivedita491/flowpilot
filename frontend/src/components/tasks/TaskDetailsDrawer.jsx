import Drawer from '../ui/Drawer'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { ASSIGNEES } from '../../data/tasksData'

const activity = [
  { id: 1, text: 'Task created', time: '2 days ago' },
  { id: 2, text: 'Priority changed to high', time: 'Yesterday' },
  { id: 3, text: 'Status moved to In Progress', time: '3 hours ago' },
]

export default function TaskDetailsDrawer({ task, onClose, onEdit, onDelete }) {
  if (!task) return null
  const assignee = ASSIGNEES.find((a) => a.id === task.assignee)

  return (
    <Drawer open={!!task} onClose={onClose} side="right" title="Task details" width="w-96">
      <div className="space-y-4">
        {/* Title + badges */}
        <div>
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 leading-snug mb-2">{task.title}</h2>
          <div className="flex flex-wrap gap-1.5">
            <Badge label={task.priority} variant={task.priority} />
            <Badge label={task.status} variant="default" />
            {task.tags?.map((t) => (
              <span key={t} className="text-[11px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400">{t}</span>
            ))}
          </div>
        </div>

        {/* Meta grid */}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
          {[
            ['Project', task.project],
            ['Assignee', assignee?.name || '—'],
            ['Due date', task.due || '—'],
            ['Duration', task.duration ? `${task.duration} min` : '—'],
            ['Status', task.status],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-neutral-400 dark:text-neutral-500">{label}</dt>
              <dd className="font-medium text-neutral-800 dark:text-neutral-200 mt-0.5">{value}</dd>
            </div>
          ))}
        </dl>

        {/* Description */}
        {task.description && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400 mb-1">Description</p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">{task.description}</p>
          </div>
        )}

        {/* Activity timeline */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400 mb-2">Activity</p>
          <ul className="space-y-2">
            {activity.map((a) => (
              <li key={a.id} className="flex items-start gap-2.5">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#4f6ef7] shrink-0" />
                <div>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300">{a.text}</p>
                  <p className="text-[11px] text-neutral-400">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
          <Button size="sm" variant="outline" className="flex-1" onClick={() => onEdit(task)}>Edit</Button>
          <Button size="sm" variant="danger" className="flex-1" onClick={() => { onDelete(task.id); onClose() }}>Delete</Button>
        </div>
      </div>
    </Drawer>
  )
}
