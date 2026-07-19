import { meetingAnalytics } from '../../data/analyticsData'

export default function MeetingAnalytics() {
  const { total, totalHours, avgDuration, withActionItems, avoided, aiSummaries } = meetingAnalytics

  const stats = [
    { label: 'Total meetings', value: total },
    { label: 'Total hours', value: `${totalHours}h` },
    { label: 'Avg duration', value: avgDuration },
    { label: 'With action items', value: withActionItems },
    { label: 'Avoided / shortened', value: avoided },
    { label: 'AI summaries', value: aiSummaries },
  ]

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-4 space-y-4">
      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Meeting analytics</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {stats.map(({ label, value }) => (
          <div key={label} className="px-3 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-800">
            <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100 leading-none">{value}</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Action item rate bar */}
      <div>
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-neutral-600 dark:text-neutral-400">Meetings with action items</span>
          <span className="font-medium text-neutral-800 dark:text-neutral-200">{withActionItems}/{total}</span>
        </div>
        <div className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-full h-1.5 overflow-hidden" role="progressbar" aria-valuenow={withActionItems} aria-valuemax={total} aria-label={`${withActionItems} of ${total} meetings had action items`}>
          <div className="h-full bg-[#4f6ef7] rounded-full" style={{ width: `${Math.round((withActionItems / total) * 100)}%` }} />
        </div>
      </div>
    </div>
  )
}
