import TaskColumn from './TaskColumn'
import { STATUSES } from '../../data/tasksData'

export default function TaskBoard({ tasks, onStatusChange, onOpen, onAddTask }) {
  return (
    <div className="overflow-x-auto pb-4 -mx-1 px-1">
      <div className="flex gap-3 min-w-max">
        {STATUSES.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={tasks.filter((t) => t.status === status)}
            onStatusChange={onStatusChange}
            onOpen={onOpen}
            onAddTask={onAddTask}
          />
        ))}
      </div>
    </div>
  )
}
