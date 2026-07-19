import Card from '../ui/Card'

const rows = [
  { label: 'Context detected', key: 'context', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950/40' },
  { label: 'Rule applied', key: 'rule', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-950/40' },
  { label: 'Decision made', key: 'decision', color: 'text-[#4f6ef7]', bg: 'bg-[#4f6ef7]/5' },
  { label: 'Expected outcome', key: 'outcome', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/40' },
]

export default function DecisionTrace({ trace }) {
  return (
    <Card>
      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-3">Decision Trace</h3>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.key} className={`rounded-lg px-3 py-2.5 ${row.bg}`}>
            <p className={`text-[11px] font-semibold uppercase tracking-wide mb-0.5 ${row.color}`}>{row.label}</p>
            <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">{trace[row.key]}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
