import { useState } from 'react'
import DocumentTabs from './DocumentTabs'
import DocumentOverview from './DocumentOverview'
import DocumentSummary from './DocumentSummary'
import DocumentActionItems from './DocumentActionItems'
import DocumentInsights from './DocumentInsights'
import DocumentChat from './DocumentChat'

export default function DocumentDetailsPanel({
  doc,
  onClose,
  onGenerateSummary,
  generating,
  onToggleActionItem,
  onAddActionToTasks,
  onAddTag,
  onRemoveTag,
  onUpdateChat,
  notification,
}) {
  const [activeTab, setActiveTab] = useState('Overview')

  const pendingCount = doc.actionItems?.filter((a) => !a.done).length ?? 0

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-700 shrink-0">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">{doc.name}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{doc.type} · {doc.source}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {doc.status !== 'Summarized' && !generating && (
            <button
              onClick={onGenerateSummary}
              className="px-2.5 py-1 text-xs font-medium rounded-lg bg-[#4f6ef7] text-white hover:bg-[#3b5bdb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
            >
              Summarise
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close document panel"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Success notification */}
      {notification && (
        <div role="status" aria-live="polite" className="mx-4 mt-3 px-3 py-2 text-xs rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 shrink-0">
          ✓ {notification}
        </div>
      )}

      {/* Tabs */}
      <div className="px-4 pt-3 shrink-0">
        <DocumentTabs
          active={activeTab}
          onChange={setActiveTab}
          actionCount={pendingCount}
        />
      </div>

      {/* Tab panels */}
      <div className="flex-1 overflow-y-auto p-4 min-h-0">
        <div
          role="tabpanel"
          id={`tabpanel-${activeTab.replace(/\s+/g, '-')}`}
          aria-labelledby={`tab-${activeTab.replace(/\s+/g, '-')}`}
        >
          {activeTab === 'Overview' && (
            <DocumentOverview doc={doc} onAddTag={onAddTag} onRemoveTag={onRemoveTag} />
          )}
          {activeTab === 'Summary' && (
            <DocumentSummary doc={doc} onGenerate={onGenerateSummary} generating={generating} />
          )}
          {activeTab === 'Action Items' && (
            <DocumentActionItems
              items={doc.actionItems}
              onToggle={onToggleActionItem}
              onAddToTasks={onAddActionToTasks}
            />
          )}
          {activeTab === 'Key Insights' && (
            <DocumentInsights insights={doc.insights} />
          )}
          {activeTab === 'Ask Document' && (
            <DocumentChat doc={doc} onUpdateChat={onUpdateChat} />
          )}
        </div>
      </div>
    </div>
  )
}
