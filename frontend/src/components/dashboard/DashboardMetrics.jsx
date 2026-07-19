import Card from '../ui/Card'

function StatCard({ label, value, trend, up }) {
  return (
    <Card className="flex flex-col gap-3">
      <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">{label}</span>
      <span className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight">{value}</span>
      <span className={`text-xs font-medium ${up ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
        {up ? '↑' : '↓'} {trend}
      </span>
    </Card>
  )
}

export default function DashboardMetrics({ metrics }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {metrics.map((m) => (
        <StatCard key={m.id} label={m.label} value={m.value} trend={m.trend} up={m.up} />
      ))}
    </div>
  )
}
