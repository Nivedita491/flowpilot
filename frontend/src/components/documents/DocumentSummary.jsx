export default function DocumentSummary({ doc, onGenerate, generating }) {
  if (!doc.summary && !generating) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z"/>
          </svg>
        </div>
        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">No summary yet</p>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">Generate an AI-powered summary of this document.</p>
        <button
          onClick={onGenerate}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-[#4f6ef7] text-white hover:bg-[#3b5bdb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] focus-visible:ring-offset-2"
        >
          Generate summary
        </button>
      </div>
    )
  }

  if (generating) {
    return (
      <div className="text-center py-12">
        <div className="w-10 h-10 border-2 border-[#4f6ef7] border-t-transparent rounded-full animate-spin mx-auto mb-3" role="status" aria-label="Generating summary" />
        <p className="text-sm text-neutral-600 dark:text-neutral-400">Analysing document…</p>
        <p className="text-xs text-neutral-400 mt-1">This usually takes a few seconds</p>
      </div>
    )
  }

  const { summary } = doc

  return (
    <div className="space-y-5">
      {/* Confidence */}
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">AI confidence</p>
        <div className="flex items-center gap-2">
          <div className="w-24 h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden" role="progressbar" aria-valuenow={summary.confidence} aria-valuemin={0} aria-valuemax={100} aria-label={`Confidence: ${summary.confidence}%`}>
            <div className="h-full bg-[#4f6ef7] rounded-full" style={{ width: `${summary.confidence}%` }} />
          </div>
          <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">{summary.confidence}%</span>
        </div>
      </div>

      {/* Executive summary */}
      <Section title="Executive summary">
        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">{summary.executive}</p>
      </Section>

      {/* Main themes */}
      <Section title="Main themes">
        <div className="flex flex-wrap gap-1.5">
          {summary.themes.map((t) => (
            <span key={t} className="px-2.5 py-1 text-xs rounded-full bg-[#4f6ef7]/10 text-[#4f6ef7] dark:text-[#7b9ef7] font-medium">{t}</span>
          ))}
        </div>
      </Section>

      {/* Important facts */}
      <Section title="Important facts">
        <ul className="space-y-1.5">
          {summary.facts.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#4f6ef7] shrink-0" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </Section>

      {/* Important dates */}
      {summary.dates?.length > 0 && (
        <Section title="Important dates">
          <ul className="space-y-1.5">
            {summary.dates.map((d) => (
              <li key={d.label} className="flex items-center justify-between text-sm">
                <span className="text-neutral-700 dark:text-neutral-300">{d.label}</span>
                <span className="text-neutral-500 dark:text-neutral-400 font-mono text-xs">{d.date}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Named entities */}
      {summary.entities?.length > 0 && (
        <Section title="Named entities">
          <div className="flex flex-wrap gap-1.5">
            {summary.entities.map((e) => (
              <span key={e} className="px-2 py-0.5 text-xs rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">{e}</span>
            ))}
          </div>
        </Section>
      )}
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-2">{title}</p>
      {children}
    </div>
  )
}
