// Generate dates relative to today (July 19 2026 = Saturday; treat Mon Jul 14 as week start)
// We'll use ISO date strings so the calendar can navigate weeks.

export const EVENT_CATEGORIES = ['Meeting', 'Focus', 'Task', 'Personal', 'Break']

export const CATEGORY_COLORS = {
  Meeting:  { bg: 'bg-blue-100 dark:bg-blue-900/50',   text: 'text-blue-700 dark:text-blue-300',   border: 'border-blue-300 dark:border-blue-700' },
  Focus:    { bg: 'bg-purple-100 dark:bg-purple-900/50', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-300 dark:border-purple-700' },
  Task:     { bg: 'bg-emerald-100 dark:bg-emerald-900/50', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-300 dark:border-emerald-700' },
  Personal: { bg: 'bg-amber-100 dark:bg-amber-900/50', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-300 dark:border-amber-700' },
  Break:    { bg: 'bg-neutral-100 dark:bg-neutral-800', text: 'text-neutral-500 dark:text-neutral-400', border: 'border-neutral-300 dark:border-neutral-600' },
}

// Helper to make absolute dates from "today"
const TODAY = '2026-07-19'
function d(offset, time) {
  const base = new Date(TODAY)
  base.setDate(base.getDate() + offset)
  return base.toISOString().slice(0, 10) + (time ? `T${time}` : '')
}

export const initialEvents = [
  // --- This week (Mon Jul 14 – Sun Jul 20) ---
  {
    id: 'ev-1',
    title: 'Weekly product sync',
    date: d(-5),            // Mon Jul 14
    startTime: '09:00',
    endTime: '09:30',
    category: 'Meeting',
    priority: 'high',
    description: 'Weekly cross-functional sync covering roadmap, blockers, and priorities.',
    conflict: false,
    recurring: true,
  },
  {
    id: 'ev-2',
    title: 'Deep work — roadmap',
    date: d(-5),
    startTime: '10:00',
    endTime: '12:00',
    category: 'Focus',
    priority: 'urgent',
    description: 'Focused time block to complete Q3 roadmap document without interruptions.',
    conflict: false,
    recurring: false,
  },
  {
    id: 'ev-3',
    title: 'Lunch with design team',
    date: d(-4),            // Tue Jul 15
    startTime: '12:30',
    endTime: '13:30',
    category: 'Personal',
    priority: 'low',
    description: 'Informal lunch to align on upcoming design sprint.',
    conflict: false,
    recurring: false,
  },
  {
    id: 'ev-4',
    title: 'Engineering standup',
    date: d(-4),
    startTime: '09:00',
    endTime: '09:15',
    category: 'Meeting',
    priority: 'medium',
    description: 'Daily async standup with the engineering team.',
    conflict: false,
    recurring: true,
  },
  {
    id: 'ev-5',
    title: 'Code review session',
    date: d(-3),            // Wed Jul 16
    startTime: '14:00',
    endTime: '15:00',
    category: 'Task',
    priority: 'high',
    description: 'Review open PRs with the backend team.',
    conflict: false,
    recurring: false,
  },
  {
    id: 'ev-6',
    title: 'User interview — pilot 3',
    date: d(-2),            // Thu Jul 17
    startTime: '11:00',
    endTime: '11:30',
    category: 'Meeting',
    priority: 'high',
    description: 'Qualitative interview with enterprise pilot user (session 3).',
    conflict: false,
    recurring: false,
  },
  {
    id: 'ev-7',
    title: 'Focus block — API docs',
    date: d(-2),
    startTime: '14:00',
    endTime: '16:00',
    category: 'Focus',
    priority: 'medium',
    description: 'Writing OpenAPI docs for public endpoints.',
    conflict: false,
    recurring: false,
  },
  {
    id: 'ev-8',
    title: 'Design review',
    date: d(0),             // Sun Jul 19 (today)
    startTime: '12:00',
    endTime: '12:45',
    category: 'Meeting',
    priority: 'high',
    description: 'Review new dashboard widget mockups with the product team.',
    conflict: true,
    recurring: false,
  },
  {
    id: 'ev-9',
    title: 'Deep work — roadmap (cont.)',
    date: d(0),
    startTime: '10:30',
    endTime: '12:00',
    category: 'Focus',
    priority: 'urgent',
    description: 'Continue finalizing Q3 roadmap.',
    conflict: true,          // overlaps ev-8 at 12:00
    recurring: false,
  },
  {
    id: 'ev-10',
    title: '1:1 with Sarah',
    date: d(0),
    startTime: '14:00',
    endTime: '14:30',
    category: 'Meeting',
    priority: 'medium',
    description: 'Weekly 1:1 check-in.',
    conflict: false,
    recurring: true,
  },
  // --- Next week ---
  {
    id: 'ev-11',
    title: 'Sprint planning',
    date: d(1),             // Mon Jul 20
    startTime: '09:00',
    endTime: '10:30',
    category: 'Meeting',
    priority: 'high',
    description: 'Sprint planning for the upcoming two-week cycle.',
    conflict: false,
    recurring: false,
  },
  {
    id: 'ev-12',
    title: 'Focus block — analytics report',
    date: d(2),             // Tue Jul 21
    startTime: '10:00',
    endTime: '12:00',
    category: 'Focus',
    priority: 'medium',
    description: 'Build analytics slide deck for all-hands.',
    conflict: false,
    recurring: false,
  },
  {
    id: 'ev-13',
    title: 'All-hands meeting',
    date: d(3),             // Wed Jul 22
    startTime: '16:00',
    endTime: '17:00',
    category: 'Meeting',
    priority: 'high',
    description: 'Company-wide all-hands with leadership updates.',
    conflict: false,
    recurring: false,
  },
]

export const unscheduledTasks = [
  { id: 'ut-1', title: 'Update onboarding specs', duration: 60, priority: 'medium', project: 'Design' },
  { id: 'ut-2', title: 'Audit landing page performance', duration: 120, priority: 'medium', project: 'Marketing' },
  { id: 'ut-3', title: 'Set up CI pipeline', duration: 240, priority: 'high', project: 'Engineering' },
]
