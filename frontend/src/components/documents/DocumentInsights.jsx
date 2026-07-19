export default function DocumentInsights({ insights }) {
  const { findings, risks, decisions, openQuestions, followUp } = insights || {}

  const isEmpty = [findings, risks, decisions, openQuestions, followUp].every((a) => !a?.length)

  if (isEmpty) {
    return (
      <div className="text-center py-12 text-sm text-neutral-500 dark:text-neutral-400">
        No insights available. Generate a summary first to extract key insights.
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <InsightSection title="Key findings" icon="🔍" items={findings} itemStyle="finding" />
      <InsightSection title="Risks" icon="⚠️" items={risks} itemStyle="risk" />
      <InsightSection title="Decisions" icon="✅" items={decisions} itemStyle="decision" />
      <InsightSection title="Open questions" icon="❓" items={openQuestions} itemStyle="question" />
      <InsightSection title="Follow-up recommendations" icon="→" items={followUp} itemStyle="followup" />
    </div>
  )
}

const ITEM_STYLES = {
  finding: 'border-l-[#4f6ef7] bg-[#4f6ef7]/5 dark:bg-[#4f6ef7]/10',
  risk: 'border-l-red-400 bg-red-50 dark:bg-red-900/10',
  decision: 'border-l-green-500 bg-green-50 dark:bg-green-900/10',
  question: 'border-l-amber-400 bg-amber-50 dark:bg-amber-900/10',
  followup: 'border-l-purple-500 bg-purple-50 dark:bg-purple-900/10',
}

function InsightSection({ title, icon, items, itemStyle }) {
  if (!items?.length) return null
  return (
    <div>
      <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-2">{icon} {title}</p>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className={`border-l-2 pl-3 pr-2 py-1.5 rounded-r-lg text-sm text-neutral-700 dark:text-neutral-300 ${ITEM_STYLES[itemStyle]}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
