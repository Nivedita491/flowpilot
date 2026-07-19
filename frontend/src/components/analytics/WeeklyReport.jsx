import { useState } from 'react'
import { weeklyReport } from '../../data/analyticsData'

export default function WeeklyReport({ range }) {
  const [exported, setExported] = useState(false)

  const handleExport = () => {
    const content = [
      `FlowPilot AI — Weekly Report`,
      `Period: ${range}`,
      `Generated: ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`,
      '',
      '## Wins',
      ...weeklyReport.wins.map((w) => `- ${w}`),
      '',
      '## Bottlenecks',
      ...weeklyReport.bottlenecks.map((b) => `- ${b}`),
      '',
      '## Improvements',
      ...weeklyReport.improvements.map((i) => `- ${i}`),
      '',
      '## Risks',
      ...weeklyReport.risks.map((r) => `- ${r}`),
      '',
      '## Next Week Priorities',
      ...weeklyReport.nextWeekPriorities.map((p) => `- ${p}`),
    ].join('\n')

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `flowpilot-report-${new Date().toISOString().slice(0, 10)}.txt`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    setExported(true)
    setTimeout(() => setExported(false), 3000)
  }

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Weekly report</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{range}</p>
        </div>
        <button
          onClick={handleExport}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
            exported
              ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400'
              : 'border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800'
          }`}
          aria-label="Download weekly report"
        >
          {exported ? '✓ Downloaded' : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download
            </>
          )}
        </button>
      </div>

      {exported && (
        <div role="status" aria-live="polite" className="px-3 py-2 text-xs rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400">
          ✓ Report downloaded successfully
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ReportSection title="🏆 Wins" items={weeklyReport.wins} accent="green" />
        <ReportSection title="🚧 Bottlenecks" items={weeklyReport.bottlenecks} accent="red" />
        <ReportSection title="📈 Improvements" items={weeklyReport.improvements} accent="blue" />
        <ReportSection title="⚠️ Risks" items={weeklyReport.risks} accent="amber" />
      </div>

      <ReportSection title="🎯 Next week priorities" items={weeklyReport.nextWeekPriorities} accent="purple" numbered />
    </div>
  )
}

const ACCENT_STYLES = {
  green: 'text-green-700 dark:text-green-400',
  red: 'text-red-600 dark:text-red-400',
  blue: 'text-[#4f6ef7] dark:text-[#7b9ef7]',
  amber: 'text-amber-600 dark:text-amber-400',
  purple: 'text-purple-600 dark:text-purple-400',
}

function ReportSection({ title, items, accent, numbered }) {
  return (
    <div>
      <p className={`text-xs font-semibold mb-2 ${ACCENT_STYLES[accent]}`}>{title}</p>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
            <span className="shrink-0 text-neutral-400 font-mono w-3">{numbered ? `${i + 1}.` : '–'}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
