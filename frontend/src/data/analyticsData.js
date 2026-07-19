// Analytics mock data — all values relative to date ranges

export const DATE_RANGES = ['Last 7 days', 'Last 14 days', 'Last 30 days', 'This quarter']

// Productivity trend — daily scores 0-100
export const productivityTrend = {
  'Last 7 days': [
    { day: 'Mon Jul 13', score: 72, tasks: 4, focus: 3.5 },
    { day: 'Tue Jul 14', score: 85, tasks: 7, focus: 5.0 },
    { day: 'Wed Jul 15', score: 68, tasks: 3, focus: 2.5 },
    { day: 'Thu Jul 16', score: 91, tasks: 9, focus: 6.0 },
    { day: 'Fri Jul 17', score: 78, tasks: 6, focus: 4.5 },
    { day: 'Sat Jul 18', score: 45, tasks: 2, focus: 1.5 },
    { day: 'Sun Jul 19', score: 62, tasks: 3, focus: 2.0 },
  ],
  'Last 14 days': [
    { day: 'Jun 30', score: 66, tasks: 5, focus: 3.0 },
    { day: 'Jul 1', score: 74, tasks: 6, focus: 4.0 },
    { day: 'Jul 2', score: 80, tasks: 8, focus: 5.5 },
    { day: 'Jul 3', score: 55, tasks: 2, focus: 1.5 },
    { day: 'Jul 4', score: 40, tasks: 1, focus: 0.5 },
    { day: 'Jul 5', score: 70, tasks: 5, focus: 3.5 },
    { day: 'Jul 6', score: 82, tasks: 7, focus: 5.0 },
    { day: 'Jul 7', score: 78, tasks: 6, focus: 4.5 },
    { day: 'Jul 8', score: 88, tasks: 8, focus: 5.5 },
    { day: 'Jul 9', score: 65, tasks: 4, focus: 3.0 },
    { day: 'Jul 10', score: 72, tasks: 5, focus: 3.5 },
    { day: 'Jul 11', score: 60, tasks: 3, focus: 2.0 },
    { day: 'Jul 12', score: 76, tasks: 6, focus: 4.0 },
    { day: 'Jul 13', score: 72, tasks: 4, focus: 3.5 },
  ],
  'Last 30 days': Array.from({ length: 30 }, (_, i) => ({
    day: `Jun ${19 + i > 30 ? `Jul ${i - 11}` : `${19 + i}`}`,
    score: Math.round(55 + Math.sin(i / 3) * 20 + Math.random() * 10),
    tasks: Math.round(3 + Math.random() * 6),
    focus: +(2 + Math.random() * 4).toFixed(1),
  })),
  'This quarter': Array.from({ length: 19 }, (_, i) => ({
    day: `Jul ${i + 1}`,
    score: Math.round(60 + Math.sin(i / 4) * 18 + Math.random() * 8),
    tasks: Math.round(3 + Math.random() * 7),
    focus: +(2.5 + Math.random() * 3.5).toFixed(1),
  })),
}

export const kpiData = {
  'Last 7 days': {
    productivityScore: { value: 74, prev: 68, unit: '/100', note: 'Best day was Thursday' },
    tasksCompleted: { value: 34, prev: 28, unit: '', note: '6 tasks overdue' },
    focusHours: { value: 25, prev: 21, unit: 'h', note: 'Daily avg 3.5h' },
    meetingHours: { value: 11, prev: 14, unit: 'h', note: '3h saved vs avg' },
    timeSaved: { value: 4.5, prev: 3.2, unit: 'h', note: 'Via AI scheduling' },
    completionRate: { value: 82, prev: 75, unit: '%', note: '↑ from last week' },
  },
  'Last 14 days': {
    productivityScore: { value: 71, prev: 65, unit: '/100', note: 'Improving trend' },
    tasksCompleted: { value: 68, prev: 55, unit: '', note: '11 tasks overdue' },
    focusHours: { value: 48, prev: 40, unit: 'h', note: 'Daily avg 3.4h' },
    meetingHours: { value: 24, prev: 28, unit: 'h', note: '4h saved vs avg' },
    timeSaved: { value: 9.0, prev: 6.5, unit: 'h', note: 'Via AI scheduling' },
    completionRate: { value: 79, prev: 72, unit: '%', note: '↑ from prior period' },
  },
  'Last 30 days': {
    productivityScore: { value: 69, prev: 62, unit: '/100', note: 'Best quarter so far' },
    tasksCompleted: { value: 142, prev: 118, unit: '', note: '18 tasks overdue' },
    focusHours: { value: 98, prev: 80, unit: 'h', note: 'Daily avg 3.3h' },
    meetingHours: { value: 52, prev: 60, unit: 'h', note: '8h saved vs avg' },
    timeSaved: { value: 18, prev: 13, unit: 'h', note: 'Via AI scheduling' },
    completionRate: { value: 76, prev: 68, unit: '%', note: '↑ from last month' },
  },
  'This quarter': {
    productivityScore: { value: 72, prev: 66, unit: '/100', note: 'Q2 avg was 66' },
    tasksCompleted: { value: 94, prev: 80, unit: '', note: '12 tasks overdue' },
    focusHours: { value: 64, prev: 52, unit: 'h', note: 'Daily avg 3.4h' },
    meetingHours: { value: 34, prev: 40, unit: 'h', note: '6h saved vs avg' },
    timeSaved: { value: 12, prev: 9, unit: 'h', note: 'Via AI scheduling' },
    completionRate: { value: 80, prev: 72, unit: '%', note: 'Q2 was 72%' },
  },
}

export const taskAnalytics = {
  byProject: [
    { name: 'Product', completed: 14, total: 18 },
    { name: 'Engineering', completed: 11, total: 15 },
    { name: 'Design', completed: 6, total: 9 },
    { name: 'Management', completed: 8, total: 8 },
    { name: 'Marketing', completed: 3, total: 7 },
  ],
  byPriority: [
    { label: 'Urgent', completed: 8, total: 9, color: '#ef4444' },
    { label: 'High', completed: 12, total: 16, color: '#f97316' },
    { label: 'Medium', completed: 10, total: 14, color: '#4f6ef7' },
    { label: 'Low', completed: 4, total: 5, color: '#10b981' },
  ],
  avgCompletionTime: '2.4 days',
  overdueCount: 6,
  completedByDay: [4, 7, 3, 9, 6, 2, 3],
  dayLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
}

export const focusAnalytics = {
  byDay: [3.5, 5.0, 2.5, 6.0, 4.5, 1.5, 2.0],
  dayLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  longestSession: '2h 40m',
  avgSession: '1h 15m',
  goalCompletion: 68,
  mostProductiveTime: '9:00 – 11:00 AM',
  weeklyGoal: 25,
  achieved: 25,
}

export const meetingAnalytics = {
  total: 12,
  totalHours: 11,
  avgDuration: '55 min',
  withActionItems: 7,
  avoided: 3,
  aiSummaries: 9,
}

export const timeAllocation = [
  { label: 'Focus work', hours: 25, color: '#4f6ef7' },
  { label: 'Meetings', hours: 11, color: '#8b5cf6' },
  { label: 'Tasks', hours: 14, color: '#10b981' },
  { label: 'Admin', hours: 6, color: '#f59e0b' },
  { label: 'Breaks', hours: 5, color: '#6b7280' },
  { label: 'Unplanned', hours: 4, color: '#ef4444' },
]

export const aiInsights = [
  {
    id: 'ins-1',
    title: 'Move deep work to morning',
    observation: 'Your productivity score drops 22% after 2 PM, suggesting afternoon energy dips are affecting output quality.',
    metric: 'Avg PM score: 61 vs AM score: 84',
    recommendation: 'Schedule all deep-focus tasks before noon and reserve afternoons for meetings and admin.',
    impact: '+15% estimated weekly productivity score',
    dismissed: false,
    accepted: false,
  },
  {
    id: 'ins-2',
    title: 'Reduce fragmented meetings',
    observation: 'You have 4 meetings under 30 minutes this week — each breaks a focus block and requires 10–15 min recovery time.',
    metric: '4 meetings < 30 min, ~60 min lost to context switching',
    recommendation: 'Batch short check-ins into a single 60-minute block on Tuesdays and Thursdays.',
    impact: '+2h focus time per week',
    dismissed: false,
    accepted: false,
  },
  {
    id: 'ins-3',
    title: 'Batch low-priority tasks',
    observation: '11 low-priority tasks were started but not finished this week, creating cognitive residue.',
    metric: '11 incomplete low-priority tasks',
    recommendation: 'Reserve a 45-minute "inbox clear" slot every Friday afternoon for low-priority tasks.',
    impact: 'Reduces overdue count by ~40%',
    dismissed: false,
    accepted: false,
  },
  {
    id: 'ins-4',
    title: 'Protect your focus blocks',
    observation: 'Wednesday and Saturday had zero focus sessions — you had meetings scheduled during your usual focus windows.',
    metric: '0h focus on Wed, 1.5h on Sat (below 3h goal)',
    recommendation: 'Block 9–11 AM on calendar as "Focus: No Meetings" for the remainder of the quarter.',
    impact: 'Closes focus goal gap by ~70%',
    dismissed: false,
    accepted: false,
  },
  {
    id: 'ins-5',
    title: 'Address overdue task backlog',
    observation: '6 tasks are now overdue, 3 of which are high or urgent priority. This is trending upward week-over-week.',
    metric: '6 overdue tasks (+2 vs last week)',
    recommendation: 'Run a 30-minute triage session Monday morning to reassign or close stale tasks.',
    impact: 'Reduces overdue count to < 3 within two weeks',
    dismissed: false,
    accepted: false,
  },
]

export const weeklyReport = {
  wins: [
    'Thursday was the highest-productivity day this quarter (score 91).',
    'Focus hours goal met for the first time in 3 weeks.',
    'Meeting hours reduced by 3h vs prior week.',
    '3 documents summarised by AI, saving ~2h of reading.',
  ],
  bottlenecks: [
    'Wednesday blocked by back-to-back meetings — zero deep work.',
    'Customer research review took 3x estimated time.',
    'Sprint planning ran 40 minutes over.',
  ],
  improvements: [
    'Earlier daily standup cleared the morning window for focus.',
    'AI task scheduler correctly blocked off Thursday AM.',
    'Batching review tasks on Tuesday improved throughput.',
  ],
  risks: [
    '6 overdue tasks risk spilling into next sprint.',
    'Series B prep work not yet started — deadline is August 30.',
  ],
  nextWeekPriorities: [
    'Finalise Q3 roadmap document (due July 25).',
    'Complete onboarding spec for design review.',
    'Schedule enterprise pilot kick-offs.',
    'Run overdue-task triage on Monday.',
  ],
}
