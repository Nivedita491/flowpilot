import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

export default function TodaySchedule({ schedule }) {
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Today&apos;s Schedule</h3>
        <Button variant="ghost" size="sm">Optimize schedule</Button>
      </div>
      <div className="space-y-2">
        {schedule.map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 p-2.5 rounded-lg border ${
              item.conflict
                ? 'border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/30'
                : 'border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/30'
            }`}
          >
            <span className="w-14 text-xs font-mono text-neutral-400 shrink-0">{item.time}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200 truncate">{item.title}</span>
                {item.conflict && (
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-red-500 shrink-0" title="Scheduling conflict">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-[11px] text-neutral-400">{item.duration}</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Badge label={item.category} variant={item.category} />
              {item.conflict && <Badge label="Conflict" variant="conflict" />}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
