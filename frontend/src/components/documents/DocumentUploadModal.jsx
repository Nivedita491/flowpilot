import { useState, useRef, useId } from 'react'

const ACCEPTED = ['application/pdf', '.pdf', '.docx', 'text/plain', '.txt']
const ACCEPTED_LABEL = '.pdf, .docx, .txt, meeting transcripts, notes'
const MAX_SIZE_MB = 50

function randomId() {
  return 'doc-upload-' + Math.random().toString(36).slice(2, 9)
}

function mockTypeFromName(name) {
  const ext = name.split('.').pop()?.toLowerCase()
  if (ext === 'pdf') return 'PDF'
  if (ext === 'docx' || ext === 'doc') return 'DOCX'
  if (ext === 'txt') return 'TXT'
  if (name.toLowerCase().includes('transcript')) return 'Transcript'
  return 'Notes'
}

export default function DocumentUploadModal({ open, onClose, onUploadComplete }) {
  const [dragging, setDragging] = useState(false)
  const [files, setFiles] = useState([]) // [{name, sizeMB, status, progress, error}]
  const [error, setError] = useState('')
  const inputRef = useRef(null)
  const errorId = useId()
  const titleId = useId()

  if (!open) return null

  const validateAndQueue = (fileList) => {
    setError('')
    const toAdd = []
    for (const f of Array.from(fileList)) {
      const sizeMB = f.size / 1_000_000
      const ext = f.name.split('.').pop()?.toLowerCase()
      const allowed = ['pdf', 'docx', 'doc', 'txt'].includes(ext)
      if (!allowed) { setError(`"${f.name}" is not a supported file type. Accepted: PDF, DOCX, TXT.`); continue }
      if (sizeMB > MAX_SIZE_MB) { setError(`"${f.name}" exceeds the 50 MB limit (${sizeMB.toFixed(1)} MB).`); continue }
      toAdd.push({ id: randomId(), name: f.name, sizeMB, status: 'queued', progress: 0, error: null })
    }
    if (!toAdd.length) return
    setFiles((prev) => [...prev, ...toAdd])
    toAdd.forEach((entry) => simulateUpload(entry))
  }

  const simulateUpload = (entry) => {
    let progress = 0
    const tick = setInterval(() => {
      progress += Math.round(10 + Math.random() * 20)
      if (progress >= 100) {
        clearInterval(tick)
        setFiles((prev) => prev.map((f) => f.id === entry.id ? { ...f, progress: 100, status: 'processing' } : f))
        // simulate processing delay
        setTimeout(() => {
          setFiles((prev) => prev.map((f) => f.id === entry.id ? { ...f, status: 'done' } : f))
          const newDoc = {
            id: entry.id,
            name: entry.name,
            type: mockTypeFromName(entry.name),
            size: Math.round(entry.sizeMB * 1_000_000),
            uploadedAt: new Date().toISOString(),
            status: 'Ready',
            source: 'Manual upload',
            tags: [],
            favourite: false,
            wordCount: Math.round(entry.sizeMB * 2000),
            summary: null,
            actionItems: [],
            insights: { findings: [], risks: [], decisions: [], openQuestions: [], followUp: [] },
            chat: [],
          }
          onUploadComplete(newDoc)
        }, 1200)
      } else {
        setFiles((prev) => prev.map((f) => f.id === entry.id ? { ...f, progress, status: 'uploading' } : f))
      }
    }, 180)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    validateAndQueue(e.dataTransfer.files)
  }

  const allDone = files.length > 0 && files.every((f) => f.status === 'done')

  const handleClose = () => {
    setFiles([])
    setError('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="absolute inset-0 bg-black/40" onClick={handleClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
          <h2 id={titleId} className="text-base font-semibold text-neutral-900 dark:text-neutral-100">Upload documents</h2>
          <button onClick={handleClose} aria-label="Close upload modal" className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Drop zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              dragging
                ? 'border-[#4f6ef7] bg-[#4f6ef7]/5'
                : 'border-neutral-300 dark:border-neutral-600 hover:border-neutral-400 dark:hover:border-neutral-500'
            }`}
          >
            <svg className="mx-auto w-10 h-10 text-neutral-400 mb-3" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Drag &amp; drop files here</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">Accepted: {ACCEPTED_LABEL} · Max {MAX_SIZE_MB} MB</p>
            <button
              onClick={() => inputRef.current?.click()}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
            >
              Choose files
            </button>
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED.join(',')}
              multiple
              className="sr-only"
              aria-label="Choose files to upload"
              onChange={(e) => validateAndQueue(e.target.files)}
            />
          </div>

          {/* Validation error */}
          {error && (
            <p id={errorId} role="alert" aria-live="assertive" className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {/* File list */}
          {files.length > 0 && (
            <ul className="space-y-3" aria-label="Upload queue">
              {files.map((f) => (
                <li key={f.id} className="text-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-neutral-800 dark:text-neutral-200 font-medium truncate max-w-[70%]">{f.name}</span>
                    <span className={`text-xs font-medium ${
                      f.status === 'done' ? 'text-green-600 dark:text-green-400'
                        : f.status === 'processing' ? 'text-blue-600 dark:text-blue-400'
                        : f.status === 'uploading' ? 'text-[#4f6ef7]'
                        : 'text-neutral-400'
                    }`}>
                      {f.status === 'done' ? '✓ Complete'
                        : f.status === 'processing' ? 'Processing…'
                        : f.status === 'uploading' ? `${f.progress}%`
                        : 'Queued'}
                    </span>
                  </div>
                  <div className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-full h-1.5 overflow-hidden" role="progressbar" aria-valuenow={f.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`Upload progress for ${f.name}`}>
                    <div
                      className={`h-full rounded-full transition-all duration-200 ${f.status === 'done' ? 'bg-green-500' : 'bg-[#4f6ef7]'}`}
                      style={{ width: `${f.status === 'processing' || f.status === 'done' ? 100 : f.progress}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-700 flex justify-end gap-2">
          <button onClick={handleClose} className="px-4 py-2 text-sm rounded-lg text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]">
            {allDone ? 'Close' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  )
}
