export const TRIGGERS = [
  { value: 'meeting_ends', label: 'When a meeting ends' },
  { value: 'task_overdue', label: 'When a task becomes overdue' },
  { value: 'daily_9am', label: 'Every day at 9 AM' },
  { value: 'weekly_friday', label: 'Every Friday at 5 PM' },
  { value: 'document_uploaded', label: 'When a document is uploaded' },
  { value: 'focus_block_ends', label: 'When a focus block ends' },
  { value: 'task_completed', label: 'When a task is completed' },
]

export const ACTIONS = [
  { value: 'summarize_notes', label: 'Summarize meeting notes' },
  { value: 'create_tasks', label: 'Create tasks from action items' },
  { value: 'schedule_focus', label: 'Schedule a focus block' },
  { value: 'send_slack', label: 'Send Slack message' },
  { value: 'generate_report', label: 'Generate daily report' },
  { value: 'notify_team', label: 'Notify team members' },
  { value: 'reschedule_tasks', label: 'Reschedule overdue tasks' },
  { value: 'summarize_document', label: 'Summarize document with AI' },
]

export const CATEGORIES = ['Productivity', 'Communication', 'Scheduling', 'Reporting']

export const initialWorkflows = [
  {
    id: 'wf-1',
    name: 'Daily standup summarizer',
    description: 'After each standup meeting, extract action items and create tasks automatically.',
    trigger: 'meeting_ends',
    action: 'create_tasks',
    category: 'Productivity',
    active: true,
    runCount: 48,
    lastRun: '2026-07-19T09:30:00Z',
    createdAt: '2026-05-10T00:00:00Z',
  },
  {
    id: 'wf-2',
    name: 'Auto-schedule focus blocks',
    description: 'Every morning at 9 AM, find two hours of free time and block them for deep work.',
    trigger: 'daily_9am',
    action: 'schedule_focus',
    category: 'Scheduling',
    active: true,
    runCount: 32,
    lastRun: '2026-07-19T09:00:00Z',
    createdAt: '2026-06-01T00:00:00Z',
  },
  {
    id: 'wf-3',
    name: 'Meeting notes → Tasks',
    description: 'After every meeting, summarize the transcript and push action items to the task list.',
    trigger: 'meeting_ends',
    action: 'summarize_notes',
    category: 'Productivity',
    active: true,
    runCount: 21,
    lastRun: '2026-07-18T16:00:00Z',
    createdAt: '2026-06-15T00:00:00Z',
  },
  {
    id: 'wf-4',
    name: 'Friday weekly report',
    description: 'Every Friday at 5 PM, generate a productivity report and send it to Slack.',
    trigger: 'weekly_friday',
    action: 'generate_report',
    category: 'Reporting',
    active: false,
    runCount: 8,
    lastRun: '2026-07-12T17:00:00Z',
    createdAt: '2026-06-20T00:00:00Z',
  },
  {
    id: 'wf-5',
    name: 'Overdue task reschedule',
    description: 'When a task becomes overdue, automatically find the next available time slot and reschedule.',
    trigger: 'task_overdue',
    action: 'reschedule_tasks',
    category: 'Scheduling',
    active: false,
    runCount: 14,
    lastRun: '2026-07-17T11:00:00Z',
    createdAt: '2026-07-01T00:00:00Z',
  },
]

export function getTriggerLabel(value) {
  return TRIGGERS.find((t) => t.value === value)?.label || value
}

export function getActionLabel(value) {
  return ACTIONS.find((a) => a.value === value)?.label || value
}

export function formatLastRun(iso) {
  if (!iso) return 'Never'
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.round(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.round(diff / 3600000)
  if (hrs < 24) return `${hrs}h ago`
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
