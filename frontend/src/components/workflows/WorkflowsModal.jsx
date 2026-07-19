import { useState } from 'react'
import Modal from '../ui/Modal'
import {
  initialWorkflows,
  TRIGGERS,
  ACTIONS,
  CATEGORIES,
  getTriggerLabel,
  getActionLabel,
  formatLastRun,
} from '../../data/workflowsData'

const CATEGORY_COLORS = {
  Productivity: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400',
  Communication: 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400',
  Scheduling: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400',
  Reporting: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400',
}

function WorkflowCard({ wf, onToggle, onDelete, onRun, running }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className={`rounded-xl border p-4 transition-colors ${wf.active ? 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900' : 'border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50'}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <p className={`text-sm font-medium ${wf.active ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-500 dark:text-neutral-500'}`}>
              {wf.name}
            </p>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[wf.category] || CATEGORY_COLORS.Productivity}`}>
              {wf.category}
            </span>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-2">{wf.description}</p>

          {/* Trigger → Action */}
          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            <span className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
              ⚡ {getTriggerLabel(wf.trigger)}
            </span>
            <svg className="w-3 h-3 text-neutral-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
            <span className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
              🔧 {getActionLabel(wf.action)}
            </span>
          </div>

          {/* Meta */}
          <div className="flex items-center gap-3 mt-2 text-[11px] text-neutral-400">
            <span>Ran {wf.runCount}×</span>
            <span>Last: {formatLastRun(wf.lastRun)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Run now */}
          <button
            onClick={() => onRun(wf.id)}
            disabled={running === wf.id || !wf.active}
            aria-label={`Run ${wf.name} now`}
            title="Run now"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-[#4f6ef7] hover:bg-[#4f6ef7]/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
          >
            <svg className={`w-3.5 h-3.5 ${running === wf.id ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              {running === wf.id
                ? <><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></>
                : <polygon points="5 3 19 12 5 21 5 3"/>
              }
            </svg>
          </button>

          {/* Toggle */}
          <button
            role="switch"
            aria-checked={wf.active}
            aria-label={wf.active ? `Disable ${wf.name}` : `Enable ${wf.name}`}
            onClick={() => onToggle(wf.id)}
            className="relative inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] focus-visible:ring-offset-2 rounded-full"
          >
            <div className={`w-9 h-5 rounded-full transition-colors ${wf.active ? 'bg-[#4f6ef7]' : 'bg-neutral-200 dark:bg-neutral-700'}`} />
            <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${wf.active ? 'translate-x-4' : ''}`} aria-hidden="true" />
          </button>

          {/* Delete */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Workflow options"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
              </svg>
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-8 z-30 w-36 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg overflow-hidden">
                <button
                  onClick={() => { onDelete(wf.id); setMenuOpen(false) }}
                  className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  Delete workflow
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function CreateForm({ onSave, onCancel }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [trigger, setTrigger] = useState(TRIGGERS[0].value)
  const [action, setAction] = useState(ACTIONS[0].value)
  const [category, setCategory] = useState(CATEGORIES[0])
  const [error, setError] = useState('')

  const handleSave = () => {
    if (!name.trim()) { setError('Workflow name is required.'); return }
    onSave({ name: name.trim(), description: description.trim(), trigger, action, category })
  }

  return (
    <div className="space-y-4 p-4 rounded-xl border border-[#4f6ef7]/30 bg-[#4f6ef7]/5">
      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Create workflow</p>

      <div>
        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1" htmlFor="wf-name">Name *</label>
        <input
          id="wf-name"
          value={name}
          onChange={(e) => { setName(e.target.value); setError('') }}
          placeholder="e.g. Morning task planner"
          className="w-full px-3 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
        />
        {error && <p role="alert" className="text-xs text-red-600 dark:text-red-400 mt-1">{error}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1" htmlFor="wf-desc">Description</label>
        <textarea
          id="wf-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What does this workflow do?"
          rows={2}
          className="w-full px-3 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1" htmlFor="wf-trigger">Trigger</label>
          <select
            id="wf-trigger"
            value={trigger}
            onChange={(e) => setTrigger(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
          >
            {TRIGGERS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1" htmlFor="wf-action">Action</label>
          <select
            id="wf-action"
            value={action}
            onChange={(e) => setAction(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
          >
            {ACTIONS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1" htmlFor="wf-category">Category</label>
        <select
          id="wf-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
        >
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleSave}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-[#4f6ef7] text-white hover:bg-[#3b5bdb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
        >
          Create workflow
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

export default function WorkflowsModal({ open, onClose }) {
  const [workflows, setWorkflows] = useState(initialWorkflows)
  const [creating, setCreating] = useState(false)
  const [running, setRunning] = useState(null)
  const [runSuccess, setRunSuccess] = useState(null)
  const [filter, setFilter] = useState('All')

  const activeCount = workflows.filter((w) => w.active).length

  const toggleWorkflow = (id) =>
    setWorkflows((prev) => prev.map((w) => w.id === id ? { ...w, active: !w.active } : w))

  const deleteWorkflow = (id) =>
    setWorkflows((prev) => prev.filter((w) => w.id !== id))

  const runWorkflow = (id) => {
    setRunning(id)
    setTimeout(() => {
      setRunning(null)
      setRunSuccess(id)
      setWorkflows((prev) => prev.map((w) => w.id === id ? { ...w, runCount: w.runCount + 1, lastRun: new Date().toISOString() } : w))
      setTimeout(() => setRunSuccess(null), 3000)
    }, 1800)
  }

  const createWorkflow = ({ name, description, trigger, action, category }) => {
    const newWf = {
      id: `wf-${Date.now()}`,
      name,
      description: description || `${getTriggerLabel(trigger)} → ${getActionLabel(action)}`,
      trigger,
      action,
      category,
      active: true,
      runCount: 0,
      lastRun: null,
      createdAt: new Date().toISOString(),
    }
    setWorkflows((prev) => [newWf, ...prev])
    setCreating(false)
  }

  const filtered = filter === 'All' ? workflows : filter === 'Active' ? workflows.filter((w) => w.active) : workflows.filter((w) => !w.active)

  return (
    <Modal open={open} onClose={onClose} title="Workflows">
      <div className="space-y-4">
        {/* Header stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
            <span><span className="font-semibold text-neutral-800 dark:text-neutral-200">{activeCount}</span> active</span>
            <span><span className="font-semibold text-neutral-800 dark:text-neutral-200">{workflows.length}</span> total</span>
          </div>
          <div role="group" aria-label="Filter workflows" className="flex rounded-lg border border-neutral-200 dark:border-neutral-700 overflow-hidden text-xs">
            {['All', 'Active', 'Inactive'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`px-2.5 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4f6ef7] ${
                  filter === f
                    ? 'bg-[#4f6ef7] text-white'
                    : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Run success banner */}
        {runSuccess && (
          <div role="status" aria-live="polite" className="px-3 py-2 text-xs rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400">
            ✓ Workflow executed successfully
          </div>
        )}

        {/* Workflow list */}
        <div className="space-y-2 max-h-72 overflow-y-auto scrollbar-thin pr-1">
          {filtered.length === 0 ? (
            <p className="text-sm text-center text-neutral-400 py-6">No workflows match this filter.</p>
          ) : (
            filtered.map((wf) => (
              <WorkflowCard
                key={wf.id}
                wf={wf}
                onToggle={toggleWorkflow}
                onDelete={deleteWorkflow}
                onRun={runWorkflow}
                running={running}
              />
            ))
          )}
        </div>

        {/* Create form / button */}
        {creating ? (
          <CreateForm onSave={createWorkflow} onCancel={() => setCreating(false)} />
        ) : (
          <button
            onClick={() => setCreating(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl border-2 border-dashed border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-[#4f6ef7] hover:text-[#4f6ef7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            Create workflow
          </button>
        )}
      </div>
    </Modal>
  )
}
