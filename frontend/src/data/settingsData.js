export const TIMEZONES = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Asia/Dubai',
  'Asia/Kolkata',
  'Asia/Tokyo',
  'Australia/Sydney',
]

export const LANGUAGES = ['English (US)', 'English (UK)', 'Spanish', 'French', 'German', 'Japanese']

export const WEEK_STARTS = ['Monday', 'Sunday', 'Saturday']

export const WORK_HOURS = {
  start: '09:00',
  end: '18:00',
}

export const initialProfile = {
  name: 'Alex Morgan',
  email: 'alex@flowpilot.ai',
  role: 'Product Manager',
  company: 'FlowPilot AI',
  timezone: 'America/New_York',
  language: 'English (US)',
  weekStart: 'Monday',
  workHoursStart: '09:00',
  workHoursEnd: '18:00',
  avatarInitials: 'AM',
}

export const initialNotifications = {
  email: {
    dailySummary: true,
    taskReminders: true,
    meetingAlerts: true,
    teamUpdates: false,
    aiInsights: true,
    weeklyReport: true,
  },
  push: {
    taskReminders: true,
    meetingAlerts: true,
    conflictWarnings: true,
    teamUpdates: false,
    aiSuggestions: false,
  },
  inApp: {
    focusDisturb: false,
    quickActions: true,
    soundEffects: false,
  },
}

export const initialAppearance = {
  theme: 'light',
  sidebarCollapsed: false,
  compactMode: false,
  animationsReduced: false,
  fontScale: 'Normal',
}

export const FONT_SCALES = ['Small', 'Normal', 'Large']

export const integrations = [
  { id: 'google-calendar', name: 'Google Calendar', description: 'Sync events and schedule', icon: '📅', connected: true, lastSync: '2 min ago' },
  { id: 'slack', name: 'Slack', description: 'Send summaries and reminders', icon: '💬', connected: true, lastSync: '5 min ago' },
  { id: 'github', name: 'GitHub', description: 'Track PR reviews as tasks', icon: '🐙', connected: false, lastSync: null },
  { id: 'notion', name: 'Notion', description: 'Import and export documents', icon: '📝', connected: false, lastSync: null },
  { id: 'zoom', name: 'Zoom', description: 'Auto-import meeting transcripts', icon: '📹', connected: true, lastSync: '1 hour ago' },
  { id: 'linear', name: 'Linear', description: 'Sync issues as tasks', icon: '🔷', connected: false, lastSync: null },
]

export const initialAiPreferences = {
  responseStyle: 'Concise',
  autoSchedule: true,
  proactiveSuggestions: true,
  meetingSummaries: true,
  decisionExplainability: true,
  contextWindow: 'Week',
  priorityLearning: true,
}

export const RESPONSE_STYLES = ['Concise', 'Detailed', 'Bullet points']
export const CONTEXT_WINDOWS = ['Today', 'Week', 'Month']

export const planInfo = {
  plan: 'Pro',
  seats: 1,
  renewal: '2026-08-19',
  storage: { used: 2.3, total: 10, unit: 'GB' },
  aiRequests: { used: 847, total: 2000, unit: 'req/mo' },
}
