import DocumentCard from './DocumentCard'

export default function DocumentLibrary({
  documents,
  selectedId,
  onSelect,
  onDelete,
  onRename,
  onToggleFavourite,
  onAddTag,
  viewMode,
}) {
  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-3">
          <svg className="w-6 h-6 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z"/>
          </svg>
        </div>
        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">No documents found</p>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">Try adjusting your search or filters, or upload a new document.</p>
      </div>
    )
  }

  if (viewMode === 'Grid') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {documents.map((doc) => (
          <DocumentCard
            key={doc.id}
            doc={doc}
            selected={selectedId === doc.id}
            onSelect={onSelect}
            onDelete={onDelete}
            onRename={onRename}
            onToggleFavourite={onToggleFavourite}
            onAddTag={onAddTag}
            mode="grid"
          />
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl overflow-hidden" role="list" aria-label="Document list">
      {documents.map((doc) => (
        <div role="listitem" key={doc.id}>
          <DocumentCard
            doc={doc}
            selected={selectedId === doc.id}
            onSelect={onSelect}
            onDelete={onDelete}
            onRename={onRename}
            onToggleFavourite={onToggleFavourite}
            onAddTag={onAddTag}
            mode="list"
          />
        </div>
      ))}
    </div>
  )
}
