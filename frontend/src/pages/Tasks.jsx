import { useState, useMemo } from 'react'
import TaskToolbar from '../components/tasks/TaskToolbar'
import TaskList from '../components/tasks/TaskList'
import TaskBoard from '../components/tasks/TaskBoard'
import MyDayView from '../components/tasks/MyDayView'
import TaskFormModal from '../components/tasks/TaskFormModal'
import TaskDetailsDrawer from '../components/tasks/TaskDetailsDrawer'
import { initialTasks } from '../data/tasksData'

const PRIORITY_RANK = { urgent: 0, high: 1, medium: 2, low: 3 }

function sortTasks(tasks, by) {
  return [...tasks].sort((a, b) => {
    if (by === 'priority') return (PRIORITY_RANK[a.priority] ?? 4) - (PRIORITY_RANK[b.priority] ?? 4)
    if (by === 'due') {
      const da = a.due ? new Date(a.due) : new Date('9999-12-31')
      const db = b.due ? new Date(b.due) : new Date('9999-12-31')
      return da - db
    }
    if (by === 'title') return a.title.localeCompare(b.title)
    if (by === 'status') return a.status.localeCompare(b.status)
    return 0
  })
}

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks)
  const [view, setView] = useState('List')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('due')
  const [filterPriority, setFilterPriority] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [detailTask, setDetailTask] = useState(null)
  const [addForStatus, setAddForStatus] = useState('To Do')

  const filtered = useMemo(() => {
    let t = tasks
    if (search.trim()) {
      const q = search.toLowerCase()
      t = t.filter((tk) =>
        tk.title.toLowerCase().includes(q) ||
        tk.project.toLowerCase().includes(q) ||
        tk.tags?.some((tag) => tag.toLowerCase().includes(q))
      )
    }
    if (filterPriority !== 'All') t = t.filter((tk) => tk.priority === filterPriority)
    if (filterStatus !== 'All') t = t.filter((tk) => tk.status === filterStatus)
    return sortTasks(t, sort)
  }, [tasks, search, sort, filterPriority, filterStatus])

  const toggle = (id) => setTasks((prev) => prev.map((t) => t.id === id ? { ...t, done: !t.done, status: !t.done ? 'Completed' : 'In Progress' } : t))
  const changeStatus = (id, status) => setTasks((prev) => prev.map((t) => t.id === id ? { ...t, status, done: status === 'Completed' } : t))
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    if (detailTask?.id === id) setDetailTask(null)
  }
  const saveTask = (task) => {
    setTasks((prev) => {
      const idx = prev.findIndex((t) => t.id === task.id)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = task
        return next
      }
      return [task, ...prev]
    })
  }

  const openAddForColumn = (status) => {
    setAddForStatus(status)
    setAddModalOpen(true)
  }

  const completedCount = tasks.filter((t) => t.done).length

  return (
    <div className="max-w-full space-y-4">
      {/* Page header */}
      <div>
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Tasks</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
          {completedCount} of {tasks.length} tasks completed this week
        </p>
      </div>

      <TaskToolbar
        view={view} onViewChange={setView}
        search={search} onSearch={setSearch}
        sort={sort} onSort={setSort}
        filterPriority={filterPriority} onFilterPriority={setFilterPriority}
        filterStatus={filterStatus} onFilterStatus={setFilterStatus}
        onAddTask={() => { setAddForStatus('To Do'); setAddModalOpen(true) }}
      />

      {/* Views */}
      {view === 'List' && (
        <TaskList
          tasks={filtered}
          onToggle={toggle}
          onStatusChange={changeStatus}
          onDelete={deleteTask}
          onOpen={setDetailTask}
        />
      )}
      {view === 'Board' && (
        <TaskBoard
          tasks={filtered}
          onStatusChange={changeStatus}
          onOpen={setDetailTask}
          onAddTask={openAddForColumn}
        />
      )}
      {view === 'My Day' && (
        <MyDayView tasks={filtered} />
      )}

      {/* Add / Edit modal */}
      <TaskFormModal
        open={addModalOpen || !!editTask}
        onClose={() => { setAddModalOpen(false); setEditTask(null) }}
        onSave={saveTask}
        initial={editTask || (addModalOpen ? { status: addForStatus } : null)}
      />

      {/* Details drawer */}
      <TaskDetailsDrawer
        task={detailTask}
        onClose={() => setDetailTask(null)}
        onEdit={(t) => { setDetailTask(null); setEditTask(t) }}
        onDelete={deleteTask}
      />
    </div>
  )
}
