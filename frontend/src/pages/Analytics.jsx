import { useState } from 'react'
import AnalyticsToolbar from '../components/analytics/AnalyticsToolbar'
import AnalyticsMetrics from '../components/analytics/AnalyticsMetrics'
import ProductivityTrend from '../components/analytics/ProductivityTrend'
import TaskAnalytics from '../components/analytics/TaskAnalytics'
import FocusAnalytics from '../components/analytics/FocusAnalytics'
import MeetingAnalytics from '../components/analytics/MeetingAnalytics'
import TimeAllocation from '../components/analytics/TimeAllocation'
import AIInsightsPanel from '../components/analytics/AIInsightsPanel'
import WeeklyReport from '../components/analytics/WeeklyReport'
import { kpiData, productivityTrend, DATE_RANGES } from '../data/analyticsData'

export default function Analytics() {
  const [range, setRange] = useState(DATE_RANGES[0])
  const [comparison, setComparison] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [exportNotification, setExportNotification] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1200)
  }

  const handleExport = () => {
    const content = JSON.stringify(
      { range, generatedAt: new Date().toISOString(), kpi: kpiData[range] },
      null, 2
    )
    const blob = new Blob([content], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `flowpilot-analytics-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    setExportNotification(true)
    setTimeout(() => setExportNotification(false), 3000)
  }

  const kpi = kpiData[range] || kpiData[DATE_RANGES[0]]
  const trend = productivityTrend[range] || productivityTrend[DATE_RANGES[0]]

  return (
    <div className="space-y-4">
      {/* Page header */}
      <div>
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Analytics</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
          Productivity insights for {range.toLowerCase()}
        </p>
      </div>

      {/* Export notification */}
      {exportNotification && (
        <div role="status" aria-live="polite" className="px-3 py-2 text-sm rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400">
          ✓ Report exported successfully
        </div>
      )}

      {/* Toolbar */}
      <AnalyticsToolbar
        range={range} onRange={setRange}
        comparison={comparison} onComparison={setComparison}
        onExport={handleExport}
        onRefresh={handleRefresh}
        refreshing={refreshing}
      />

      {/* KPI cards */}
      <AnalyticsMetrics data={kpi} comparison={comparison} />

      {/* Productivity trend */}
      <ProductivityTrend data={trend} />

      {/* Task + Focus analytics — side by side on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TaskAnalytics />
        <FocusAnalytics />
      </div>

      {/* Meeting + Time allocation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MeetingAnalytics />
        <TimeAllocation />
      </div>

      {/* AI Insights */}
      <AIInsightsPanel />

      {/* Weekly report */}
      <WeeklyReport range={range} />
    </div>
  )
}
