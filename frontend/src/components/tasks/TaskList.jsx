import TaskListItem from './TaskListItem'

export default function TaskList({ tasks, onToggle, onStatusChange, onDelete, onOpen }) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-neutral-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-10 h-10 mb-3 opacity-40">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p className="text-sm">No tasks match your filters.</p>
      </div>
    )
  }

  return (
    <ul className="space-y-1.5" role="list">
      {tasks.map((task) => (
        <TaskListItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
          onOpen={onOpen}
        />
      ))}
    </ul>
  )
}
