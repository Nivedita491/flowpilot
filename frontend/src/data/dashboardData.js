export const metrics = [
  { id: 'tasks', label: 'Tasks Completed', value: 12, total: 18, unit: '', trend: '+3 vs yesterday', up: true },
  { id: 'focus', label: 'Focus Time', value: '3h 20m', total: null, unit: '', trend: '+40m vs avg', up: true },
  { id: 'meetings', label: 'Meetings Summarized', value: 4, total: null, unit: '', trend: 'All caught up', up: true },
  { id: 'saved', label: 'Time Saved', value: '1h 45m', total: null, unit: '', trend: 'This week', up: true },
]

export const dailyFocus = {
  goal: 'Complete Q3 roadmap review and send stakeholder brief',
  duration: '90 min',
  progress: 42,
  startedAt: null,
}

export const schedule = [
  {
    id: 's1',
    time: '09:00',
    title: 'Product sync',
    duration: '30 min',
    category: 'Meeting',
    status: 'upcoming',
    conflict: false,
  },
  {
    id: 's2',
    time: '10:30',
    title: 'Deep work — roadmap',
    duration: '90 min',
    category: 'Focus',
    status: 'upcoming',
    conflict: false,
  },
  {
    id: 's3',
    time: '12:00',
    title: 'Design review',
    duration: '45 min',
    category: 'Meeting',
    status: 'conflict',
    conflict: true,
  },
  {
    id: 's4',
    time: '14:00',
    title: '1:1 with Sarah',
    duration: '30 min',
    category: 'Meeting',
    status: 'upcoming',
    conflict: false,
  },
  {
    id: 's5',
    time: '15:30',
    title: 'Code review',
    duration: '60 min',
    category: 'Task',
    status: 'upcoming',
    conflict: false,
  },
]

export const tasks = [
  {
    id: 't1',
    name: 'Finalize Q3 roadmap document',
    project: 'Product',
    priority: 'high',
    due: 'Today',
    duration: '45 min',
    done: false,
  },
  {
    id: 't2',
    name: 'Review and merge auth PR #214',
    project: 'Engineering',
    priority: 'high',
    due: 'Today',
    duration: '30 min',
    done: false,
  },
  {
    id: 't3',
    name: 'Send weekly team update',
    project: 'Management',
    priority: 'medium',
    due: 'Today',
    duration: '15 min',
    done: true,
  },
  {
    id: 't4',
    name: 'Update onboarding flow specs',
    project: 'Design',
    priority: 'medium',
    due: 'Tomorrow',
    duration: '60 min',
    done: false,
  },
  {
    id: 't5',
    name: 'Prepare analytics report',
    project: 'Analytics',
    priority: 'low',
    due: 'Fri',
    duration: '90 min',
    done: false,
  },
]

export const recommendations = [
  {
    id: 'r1',
    recommendation: 'Block 2 hours tomorrow morning for deep work',
    reasoning: 'Your calendar is clear 8–11 AM and your focus score peaks before noon.',
    action: 'Block time on calendar',
  },
  {
    id: 'r2',
    recommendation: 'Reschedule the 12:00 Design review to 13:15',
    reasoning: 'It conflicts with your roadmap focus block. Moving it resolves the overlap.',
    action: 'Reschedule meeting',
  },
  {
    id: 'r3',
    recommendation: 'Delegate analytics report to Jordan',
    reasoning: 'Jordan has capacity this week and the report is low priority for you.',
    action: 'Assign to Jordan',
  },
]

export const decisionTrace = {
  context: 'Three high-priority tasks due today, calendar has a conflict at 12:00, focus window open 10:30–12:00.',
  rule: 'Protect deep work windows; surface conflicts early; deprioritize low-urgency items.',
  decision: 'Recommend rescheduling the conflicting meeting and blocking tomorrow morning for deferred work.',
  outcome: 'Estimated 90 min recovered; all high-priority tasks completable today.',
}

export const weeklyProductivity = [
  { day: 'Mon', focus: 65, tasks: 8 },
  { day: 'Tue', focus: 80, tasks: 11 },
  { day: 'Wed', focus: 55, tasks: 7 },
  { day: 'Thu', focus: 90, tasks: 14 },
  { day: 'Fri', focus: 70, tasks: 10 },
  { day: 'Sat', focus: 30, tasks: 4 },
  { day: 'Sun', focus: 20, tasks: 2 },
]
