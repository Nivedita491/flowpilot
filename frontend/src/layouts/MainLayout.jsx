import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import MobileSidebar from '../components/layout/MobileSidebar'
import Topbar from '../components/layout/Topbar'
import AssistantDrawer from '../components/assistant/AssistantDrawer'
import Modal from '../components/ui/Modal'
import Button from '../components/ui/Button'

export default function MainLayout({ darkMode, onToggleDark }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [workflowsOpen, setWorkflowsOpen] = useState(false)

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? 'dark' : ''}`}>
      {/* Desktop sidebar */}
      <Sidebar
        collapsed={collapsed}
        onAssistantOpen={() => setAssistantOpen(true)}
        onWorkflowsOpen={() => setWorkflowsOpen(true)}
      />

      {/* Mobile sidebar */}
      <MobileSidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onAssistantOpen={() => setAssistantOpen(true)}
      />

      {/* Main column */}
      <div className="flex flex-col flex-1 min-w-0 bg-neutral-50 dark:bg-neutral-950">
        <Topbar
          onMenuOpen={() => setMobileOpen(true)}
          onCollapse={() => setCollapsed((c) => !c)}
          collapsed={collapsed}
          darkMode={darkMode}
          onToggleDark={onToggleDark}
          onAssistantOpen={() => setAssistantOpen(true)}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 scrollbar-thin">
          <Outlet />
        </main>
      </div>

      {/* AI Assistant drawer */}
      <AssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />

      {/* Workflows modal */}
      <Modal open={workflowsOpen} onClose={() => setWorkflowsOpen(false)} title="Workflows">
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">
          Automate repetitive tasks by connecting triggers and actions.
        </p>
        <div className="space-y-2 mb-4">
          {['Daily standup summarizer', 'Auto-schedule focus blocks', 'Meeting notes → Tasks'].map((w) => (
            <div key={w} className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">{w}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">Active</span>
            </div>
          ))}
        </div>
        <Button variant="outline" size="sm" className="w-full" onClick={() => setWorkflowsOpen(false)}>
          + Create workflow
        </Button>
      </Modal>
    </div>
  )
}
