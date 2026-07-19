import SettingsSection from './SettingsSection'
import { Toggle } from './SettingsRow'

const EMAIL_ROWS = [
  { key: 'dailySummary', label: 'Daily summary', description: 'Morning overview of your tasks and schedule' },
  { key: 'taskReminders', label: 'Task reminders', description: 'Reminders before task deadlines' },
  { key: 'meetingAlerts', label: 'Meeting alerts', description: '10-minute warning before meetings' },
  { key: 'teamUpdates', label: 'Team updates', description: 'When teammates complete shared tasks' },
  { key: 'aiInsights', label: 'AI insights', description: 'Weekly AI productivity recommendations' },
  { key: 'weeklyReport', label: 'Weekly report', description: 'Every Friday productivity summary' },
]

const PUSH_ROWS = [
  { key: 'taskReminders', label: 'Task reminders' },
  { key: 'meetingAlerts', label: 'Meeting alerts' },
  { key: 'conflictWarnings', label: 'Schedule conflict warnings' },
  { key: 'teamUpdates', label: 'Team updates' },
  { key: 'aiSuggestions', label: 'AI suggestions' },
]

const IN_APP_ROWS = [
  { key: 'focusDisturb', label: 'Allow notifications during focus mode' },
  { key: 'quickActions', label: 'Show quick action suggestions' },
  { key: 'soundEffects', label: 'Sound effects' },
]

function NotifGroup({ title, rows, values, onChange, prefix }) {
  return (
    <div>
      <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-3">{title}</p>
      <ul className="space-y-3" role="list">
        {rows.map(({ key, label, description }) => {
          const id = `${prefix}-${key}`
          return (
            <li key={key} className="flex items-start justify-between gap-4">
              <div>
                <label htmlFor={id} className="text-sm text-neutral-800 dark:text-neutral-200 font-medium cursor-pointer">{label}</label>
                {description && <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{description}</p>}
              </div>
              <div className="shrink-0 mt-0.5">
                <Toggle id={id} checked={values[key]} onChange={(v) => onChange(key, v)} />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function NotificationSettings({ notifications, onChange }) {
  return (
    <SettingsSection title="Notifications" description="Choose how and when FlowPilot reaches you">
      <NotifGroup title="Email" rows={EMAIL_ROWS} values={notifications.email} onChange={(k, v) => onChange('email', k, v)} prefix="email" />
      <div className="border-t border-neutral-100 dark:border-neutral-800 pt-5">
        <NotifGroup title="Push" rows={PUSH_ROWS} values={notifications.push} onChange={(k, v) => onChange('push', k, v)} prefix="push" />
      </div>
      <div className="border-t border-neutral-100 dark:border-neutral-800 pt-5">
        <NotifGroup title="In-app" rows={IN_APP_ROWS} values={notifications.inApp} onChange={(k, v) => onChange('inApp', k, v)} prefix="inapp" />
      </div>
    </SettingsSection>
  )
}
