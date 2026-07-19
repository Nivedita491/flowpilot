import { useState, useMemo } from 'react'
import DocumentToolbar from '../components/documents/DocumentToolbar'
import DocumentLibrary from '../components/documents/DocumentLibrary'
import DocumentDetailsPanel from '../components/documents/DocumentDetailsPanel'
import DocumentUploadModal from '../components/documents/DocumentUploadModal'
import { initialDocuments } from '../data/documentsData'

function sortDocs(docs, by) {
  return [...docs].sort((a, b) => {
    if (by === 'newest') return new Date(b.uploadedAt) - new Date(a.uploadedAt)
    if (by === 'oldest') return new Date(a.uploadedAt) - new Date(b.uploadedAt)
    if (by === 'name') return a.name.localeCompare(b.name)
    if (by === 'size') return b.size - a.size
    return 0
  })
}

const MOCK_SUMMARIES = {
  executive: 'AI-generated executive summary: This document covers the key topics discussed, outlines major decisions, identifies action items, and provides recommendations for next steps based on the content analysed.',
  themes: ['Key findings', 'Recommendations', 'Action items', 'Next steps'],
  facts: ['Document processed successfully', 'Content analysed across all sections', 'Action items and decisions extracted'],
  dates: [],
  entities: [],
  confidence: 82,
}

export default function Documents() {
  const [documents, setDocuments] = useState(initialDocuments)
  const [selectedId, setSelectedId] = useState(null)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')
  const [filterType, setFilterType] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [viewMode, setViewMode] = useState('Grid')
  const [uploadOpen, setUploadOpen] = useState(false)
  const [generatingId, setGeneratingId] = useState(null)
  const [notification, setNotification] = useState(null)

  const selectedDoc = documents.find((d) => d.id === selectedId) || null

  const filtered = useMemo(() => {
    let docs = documents
    if (search.trim()) {
      const q = search.toLowerCase()
      docs = docs.filter((d) =>
        d.name.toLowerCase().includes(q) ||
        d.source.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q))
      )
    }
    if (filterType !== 'All') docs = docs.filter((d) => d.type === filterType)
    if (filterStatus !== 'All') docs = docs.filter((d) => d.status === filterStatus)
    return sortDocs(docs, sort)
  }, [documents, search, sort, filterType, filterStatus])

  const updateDoc = (id, patch) =>
    setDocuments((prev) => prev.map((d) => d.id === id ? { ...d, ...patch } : d))

  const handleDelete = (id) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const handleRename = (id, name) => updateDoc(id, { name })

  const handleToggleFavourite = (id) =>
    setDocuments((prev) => prev.map((d) => d.id === id ? { ...d, favourite: !d.favourite } : d))

  const handleAddTag = (id, tag) =>
    setDocuments((prev) => prev.map((d) => d.id === id && !d.tags.includes(tag) ? { ...d, tags: [...d.tags, tag] } : d))

  const handleRemoveTag = (id, tag) =>
    setDocuments((prev) => prev.map((d) => d.id === id ? { ...d, tags: d.tags.filter((t) => t !== tag) } : d))

  const handleGenerateSummary = () => {
    if (!selectedId) return
    setGeneratingId(selectedId)
    setTimeout(() => {
      const summary = {
        ...MOCK_SUMMARIES,
        entities: [documents.find((d) => d.id === selectedId)?.name.split('.')[0]],
      }
      updateDoc(selectedId, { status: 'Summarized', summary })
      setGeneratingId(null)
      showNotification('Summary generated successfully')
    }, 2200)
  }

  const showNotification = (msg) => {
    setNotification(msg)
    setTimeout(() => setNotification(null), 4000)
  }

  const handleToggleActionItem = (itemId) => {
    setDocuments((prev) => prev.map((d) => {
      if (d.id !== selectedId) return d
      return {
        ...d,
        actionItems: d.actionItems.map((a) => a.id === itemId ? { ...a, done: !a.done } : a),
      }
    }))
  }

  const handleAddActionToTasks = (itemId) => {
    setDocuments((prev) => prev.map((d) => {
      if (d.id !== selectedId) return d
      return {
        ...d,
        actionItems: d.actionItems.map((a) => a.id === itemId ? { ...a, addedToTasks: true } : a),
      }
    }))
    showNotification('Action item added to Tasks')
  }

  const handleUpdateChat = (docId, chat) => {
    setDocuments((prev) => prev.map((d) => d.id === docId ? { ...d, chat } : d))
  }

  const handleUploadComplete = (newDoc) => {
    setDocuments((prev) => [newDoc, ...prev])
    showNotification(`"${newDoc.name}" uploaded successfully`)
  }

  const summarizedCount = documents.filter((d) => d.status === 'Summarized').length

  return (
    <div className="space-y-4">
      {/* Page header */}
      <div>
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Documents</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
          {documents.length} documents · {summarizedCount} summarised by AI
        </p>
      </div>

      {/* Global notification */}
      {notification && !selectedId && (
        <div role="status" aria-live="polite" className="px-3 py-2 text-sm rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400">
          ✓ {notification}
        </div>
      )}

      <DocumentToolbar
        search={search} onSearch={setSearch}
        sort={sort} onSort={setSort}
        filterType={filterType} onFilterType={setFilterType}
        filterStatus={filterStatus} onFilterStatus={setFilterStatus}
        viewMode={viewMode} onViewMode={setViewMode}
        onUpload={() => setUploadOpen(true)}
      />

      {/* Two-panel layout */}
      <div className={`flex flex-col gap-4 ${selectedDoc ? 'lg:flex-row lg:items-start' : ''}`}>
        {/* Left — document library */}
        <div className={selectedDoc ? 'lg:w-[55%] min-w-0' : 'w-full'}>
          <DocumentLibrary
            documents={filtered}
            selectedId={selectedId}
            onSelect={(doc) => setSelectedId(doc.id === selectedId ? null : doc.id)}
            onDelete={handleDelete}
            onRename={handleRename}
            onToggleFavourite={handleToggleFavourite}
            onAddTag={handleAddTag}
            viewMode={viewMode}
          />
        </div>

        {/* Right — details panel */}
        {selectedDoc && (
          <div className="lg:w-[45%] lg:sticky lg:top-4 min-w-0" style={{ maxHeight: 'calc(100vh - 120px)' }}>
            <DocumentDetailsPanel
              doc={selectedDoc}
              onClose={() => setSelectedId(null)}
              onGenerateSummary={handleGenerateSummary}
              generating={generatingId === selectedId}
              onToggleActionItem={handleToggleActionItem}
              onAddActionToTasks={handleAddActionToTasks}
              onAddTag={handleAddTag}
              onRemoveTag={handleRemoveTag}
              onUpdateChat={handleUpdateChat}
              notification={notification}
            />
          </div>
        )}
      </div>

      {/* Upload modal */}
      <DocumentUploadModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploadComplete={handleUploadComplete}
      />
    </div>
  )
}
