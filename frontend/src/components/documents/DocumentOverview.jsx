import { formatFileSize, readingTime } from '../../data/documentsData'

const STATUS_STYLES = {
  Processing: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
  Ready: 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400',
  Summarized: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400',
  Error: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0">
      <dt className="text-xs text-neutral-500 dark:text-neutral-400 shrink-0 w-32">{label}</dt>
      <dd className="text-xs text-neutral-800 dark:text-neutral-200 text-right">{value}</dd>
    </div>
  )
}

export default function DocumentOverview({ doc, onAddTag, onRemoveTag }) {
  return (
    <div className="space-y-4">
      <dl className="bg-neutral-50 dark:bg-neutral-800/50 rounded-xl p-4">
        <Row label="File type" value={doc.type} />
        <Row label="File size" value={formatFileSize(doc.size)} />
        <Row label="Status" value={<span className={`px-2 py-0.5 rounded-full font-medium ${STATUS_STYLES[doc.status]}`}>{doc.status}</span>} />
        <Row label="Source" value={doc.source} />
        <Row label="Uploaded" value={new Date(doc.uploadedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} />
        {doc.wordCount > 0 && <Row label="Word count" value={doc.wordCount.toLocaleString()} />}
        {doc.wordCount > 0 && <Row label="Reading time" value={readingTime(doc.wordCount)} />}
      </dl>

      {/* Tags */}
      <div>
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">Tags</p>
        <div className="flex flex-wrap gap-1.5">
          {doc.tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
              {tag}
              <button
                onClick={() => onRemoveTag(doc.id, tag)}
                aria-label={`Remove tag ${tag}`}
                className="text-neutral-400 hover:text-red-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4f6ef7] rounded"
              >×</button>
            </span>
          ))}
          <AddTagInput onAdd={(t) => onAddTag(doc.id, t)} />
        </div>
      </div>
    </div>
  )
}

function AddTagInput({ onAdd }) {
  const [editing, setEditing] = useState(false)
  const [val, setVal] = useState('')

  const submit = () => {
    const t = val.trim().toLowerCase()
    if (t) onAdd(t)
    setVal('')
    setEditing(false)
  }

  if (!editing) return (
    <button
      onClick={() => setEditing(true)}
      className="px-2 py-0.5 text-xs rounded-full border border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-500 hover:border-[#4f6ef7] hover:text-[#4f6ef7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
    >+ Add tag</button>
  )

  return (
    <input
      autoFocus
      value={val}
      onChange={(e) => setVal(e.target.value)}
      onBlur={submit}
      onKeyDown={(e) => { if (e.key === 'Enter') submit(); if (e.key === 'Escape') { setEditing(false); setVal('') } }}
      placeholder="tag name"
      className="px-2 py-0.5 text-xs rounded-full border border-[#4f6ef7] bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus-visible:outline-none w-24"
      aria-label="New tag name"
    />
  )
}

// need useState in same file
import { useState } from 'react'
