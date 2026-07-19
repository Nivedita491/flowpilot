import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import MobileSidebar from '../components/layout/MobileSidebar'
import Topbar from '../components/layout/Topbar'
import AssistantDrawer from '../components/assistant/AssistantDrawer'
import WorkflowsModal from '../components/workflows/WorkflowsModal'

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
        <main
          id="main-content"
          className="flex-1 overflow-y-auto p-4 lg:p-6 scrollbar-thin"
          tabIndex={-1}
        >
          <Outlet context={{ darkMode, onToggleDark }} />
        </main>
      </div>

      {/* AI Assistant drawer */}
      <AssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />

      {/* Workflows modal */}
      <WorkflowsModal open={workflowsOpen} onClose={() => setWorkflowsOpen(false)} />
    </div>
  )
}
