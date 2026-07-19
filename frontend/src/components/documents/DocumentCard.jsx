import { useState } from 'react'
import { formatFileSize } from '../../data/documentsData'

const TYPE_ICONS = {
  PDF: { bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400', label: 'PDF' },
  DOCX: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400', label: 'DOC' },
  TXT: { bg: 'bg-neutral-100 dark:bg-neutral-800', text: 'text-neutral-600 dark:text-neutral-400', label: 'TXT' },
  Transcript: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-600 dark:text-purple-400', label: 'TRN' },
  Notes: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400', label: 'NOTE' },
}

const STATUS_STYLES = {
  Processing: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
  Ready: 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400',
  Summarized: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400',
  Error: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function DocumentCard({ doc, selected, onSelect, onDelete, onRename, onToggleFavourite, mode = 'grid' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [renaming, setRenaming] = useState(false)
  const [newName, setNewName] = useState(doc.name)
  const icon = TYPE_ICONS[doc.type] || TYPE_ICONS.TXT

  const handleRename = () => {
    if (newName.trim()) onRename(doc.id, newName.trim())
    setRenaming(false)
  }

  const MenuBtn = ({ label, onClick, danger }) => (
    <button
      onClick={() => { onClick(); setMenuOpen(false) }}
      className={`w-full text-left px-3 py-2 text-sm transition-colors ${danger ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20' : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
    >
      {label}
    </button>
  )

  if (mode === 'list') {
    return (
      <div
        className={`flex items-center gap-3 px-4 py-3 cursor-pointer border-b border-neutral-100 dark:border-neutral-800 last:border-0 transition-colors ${
          selected ? 'bg-[#4f6ef7]/5 dark:bg-[#4f6ef7]/10' : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
        }`}
        onClick={() => onSelect(doc)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onSelect(doc)}
        aria-label={`Select document: ${doc.name}`}
        aria-pressed={selected}
      >
        {/* Icon */}
        <div className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${icon.bg} ${icon.text}`}>
          {icon.label}
        </div>

        {/* Name */}
        <div className="flex-1 min-w-0">
          {renaming ? (
            <input
              autoFocus
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onBlur={handleRename}
              onKeyDown={(e) => { if (e.key === 'Enter') handleRename(); if (e.key === 'Escape') setRenaming(false) }}
              onClick={(e) => e.stopPropagation()}
              className="w-full text-sm border border-[#4f6ef7] rounded px-2 py-0.5 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4f6ef7]"
              aria-label="Rename document"
            />
          ) : (
            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">{doc.name}</p>
          )}
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{doc.source} · {formatDate(doc.uploadedAt)}</p>
        </div>

        {/* Meta */}
        <div className="hidden sm:flex items-center gap-3 shrink-0 text-xs text-neutral-500 dark:text-neutral-400">
          <span>{formatFileSize(doc.size)}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[doc.status]}`}>{doc.status}</span>
          {doc.favourite && <span className="text-amber-400" aria-label="Favourite">★</span>}
        </div>

        {/* Actions */}
        <div className="relative shrink-0" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Document actions"
            aria-expanded={menuOpen}
            className="p-1.5 rounded-md text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
            </svg>
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-8 z-30 w-44 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg overflow-hidden">
              <MenuBtn label={doc.favourite ? '☆ Unfavourite' : '★ Favourite'} onClick={() => onToggleFavourite(doc.id)} />
              <MenuBtn label="✏️ Rename" onClick={() => setRenaming(true)} />
              <MenuBtn label="🗑️ Delete" onClick={() => onDelete(doc.id)} danger />
            </div>
          )}
        </div>
      </div>
    )
  }

  // Grid mode
  return (
    <div
      className={`relative flex flex-col p-4 rounded-xl border cursor-pointer transition-all ${
        selected
          ? 'border-[#4f6ef7] bg-[#4f6ef7]/5 dark:bg-[#4f6ef7]/10 shadow-sm'
          : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-600 hover:shadow-sm'
      }`}
      onClick={() => onSelect(doc)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(doc)}
      aria-label={`Select document: ${doc.name}`}
      aria-pressed={selected}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold ${icon.bg} ${icon.text}`}>
          {icon.label}
        </div>
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => onToggleFavourite(doc.id)}
            aria-label={doc.favourite ? 'Remove from favourites' : 'Add to favourites'}
            className={`p-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${doc.favourite ? 'text-amber-400' : 'text-neutral-300 dark:text-neutral-600 hover:text-amber-400'}`}
          >
            ★
          </button>
          <div className="relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Document actions"
              aria-expanded={menuOpen}
              className="p-1 rounded text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>
              </svg>
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-7 z-30 w-44 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg overflow-hidden">
                <MenuBtn label={doc.favourite ? '☆ Unfavourite' : '★ Favourite'} onClick={() => onToggleFavourite(doc.id)} />
                <MenuBtn label="✏️ Rename" onClick={() => setRenaming(true)} />
                <MenuBtn label="🗑️ Delete" onClick={() => onDelete(doc.id)} danger />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Name */}
      {renaming ? (
        <input
          autoFocus
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onBlur={handleRename}
          onKeyDown={(e) => { if (e.key === 'Enter') handleRename(); if (e.key === 'Escape') setRenaming(false) }}
          onClick={(e) => e.stopPropagation()}
          className="text-sm font-medium border border-[#4f6ef7] rounded px-2 py-0.5 mb-1 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4f6ef7]"
          aria-label="Rename document"
        />
      ) : (
        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 line-clamp-2 mb-1">{doc.name}</p>
      )}

      <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-2">{doc.source}</p>

      {/* Tags */}
      {doc.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {doc.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-1.5 py-0.5 text-xs rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">{tag}</span>
          ))}
          {doc.tags.length > 3 && <span className="text-xs text-neutral-400">+{doc.tags.length - 3}</span>}
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between text-xs">
        <span className="text-neutral-400">{formatFileSize(doc.size)} · {new Date(doc.uploadedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        <span className={`px-2 py-0.5 rounded-full font-medium ${STATUS_STYLES[doc.status]}`}>{doc.status}</span>
      </div>
    </div>
  )
}
