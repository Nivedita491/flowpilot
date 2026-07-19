import Button from '../components/ui/Button'
import DashboardMetrics from '../components/dashboard/DashboardMetrics'
import DailyFocusCard from '../components/dashboard/DailyFocusCard'
import TodaySchedule from '../components/dashboard/TodaySchedule'
import PriorityTasks from '../components/dashboard/PriorityTasks'
import AIRecommendations from '../components/dashboard/AIRecommendations'
import DecisionTrace from '../components/dashboard/DecisionTrace'
import WeeklyProductivity from '../components/dashboard/WeeklyProductivity'
import {
  metrics,
  dailyFocus,
  schedule,
  tasks,
  recommendations,
  decisionTrace,
  weeklyProductivity,
} from '../data/dashboardData'

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
})

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Good morning, Alex 👋</h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">{today} · You have 5 tasks due today and 1 schedule conflict to resolve.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zm0 16a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            Ask FlowPilot
          </Button>
          <Button variant="primary" size="sm">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            Plan my day
          </Button>
        </div>
      </div>

      {/* Metric cards */}
      <DashboardMetrics metrics={metrics} />

      {/* Middle row: Daily focus + Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <DailyFocusCard focus={dailyFocus} />
        </div>
        <div className="lg:col-span-3">
          <TodaySchedule schedule={schedule} />
        </div>
      </div>

      {/* Priority tasks + AI recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <PriorityTasks tasks={tasks} />
        <AIRecommendations recommendations={recommendations} />
      </div>

      {/* Decision trace + Weekly productivity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DecisionTrace trace={decisionTrace} />
        <WeeklyProductivity data={weeklyProductivity} />
      </div>
    </div>
  )
}
