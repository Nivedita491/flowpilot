export const FILE_TYPES = ['PDF', 'DOCX', 'TXT', 'Transcript', 'Notes']

export const DOC_STATUSES = ['Processing', 'Ready', 'Summarized', 'Error']

export const initialDocuments = [
  {
    id: 'doc-1',
    name: 'Q3 Product Roadmap.pdf',
    type: 'PDF',
    size: 2340000,
    uploadedAt: '2026-07-18T09:14:00Z',
    status: 'Summarized',
    source: 'Google Drive',
    tags: ['roadmap', 'Q3', 'product'],
    favourite: true,
    wordCount: 4820,
    summary: {
      executive: 'The Q3 roadmap outlines six key initiatives across platform stability, AI feature expansion, and enterprise onboarding improvements. Primary focus is on reducing churn through improved onboarding and embedding FlowPilot intelligence into daily workflows.',
      themes: ['AI integration', 'Enterprise onboarding', 'Platform reliability', 'Analytics improvements'],
      facts: [
        'Six initiatives planned for Q3',
        'Target 20% reduction in onboarding drop-off',
        'AI assistant to reach 70% daily active usage',
        'Three enterprise pilots kicking off in August',
      ],
      dates: [
        { label: 'Roadmap freeze', date: '2026-07-25' },
        { label: 'Engineering kickoff', date: '2026-08-01' },
        { label: 'Beta release', date: '2026-09-01' },
        { label: 'Q3 end', date: '2026-09-30' },
      ],
      entities: ['FlowPilot AI', 'Alex Mercer', 'Engineering', 'Product', 'Acme Corp', 'Beta Program'],
      confidence: 94,
    },
    actionItems: [
      { id: 'ai-1', task: 'Finalise onboarding flow specs', owner: 'Sarah R.', due: '2026-07-25', priority: 'high', done: false, addedToTasks: false },
      { id: 'ai-2', task: 'Schedule engineering kickoff', owner: 'Alex M.', due: '2026-07-22', priority: 'urgent', done: false, addedToTasks: false },
      { id: 'ai-3', task: 'Prepare enterprise pilot decks', owner: 'Jordan L.', due: '2026-08-01', priority: 'medium', done: false, addedToTasks: false },
      { id: 'ai-4', task: 'Update analytics dashboard for Q3 metrics', owner: 'Dev Team', due: '2026-08-15', priority: 'medium', done: true, addedToTasks: false },
    ],
    insights: {
      findings: [
        'AI usage targets are aggressive but achievable given current growth trajectory.',
        'Enterprise segment is under-resourced relative to roadmap ambition.',
        'Three initiatives have overlapping dependencies on the core data pipeline.',
      ],
      risks: [
        'Pilot launch date conflicts with two major engineering milestones.',
        'Onboarding redesign scope may expand — no buffer allocated.',
      ],
      decisions: [
        'Defer mobile app to Q4.',
        'Prioritise reliability over new features in July.',
      ],
      openQuestions: [
        'Who owns the enterprise pilot coordination?',
        'Is the beta program invite list finalised?',
      ],
      followUp: [
        'Align sales on enterprise positioning before August.',
        'Review pilot success criteria with Customer Success.',
      ],
    },
    chat: [],
  },
  {
    id: 'doc-2',
    name: 'Design Review Notes — Jul 15.txt',
    type: 'Notes',
    size: 48000,
    uploadedAt: '2026-07-15T16:45:00Z',
    status: 'Summarized',
    source: 'Manual upload',
    tags: ['design', 'meeting', 'july'],
    favourite: false,
    wordCount: 920,
    summary: {
      executive: 'Design review covered dashboard widget redesign, navigation consolidation, and new AI assistant UI. Three designs approved for prototyping, two deferred.',
      themes: ['Dashboard redesign', 'Navigation', 'AI assistant UI'],
      facts: ['Three designs approved', 'Two designs deferred', 'Next review set for July 29'],
      dates: [{ label: 'Next design review', date: '2026-07-29' }],
      entities: ['Sarah R.', 'Design Team', 'Alex M.'],
      confidence: 88,
    },
    actionItems: [
      { id: 'ai-5', task: 'Prototype approved dashboard widgets', owner: 'Sarah R.', due: '2026-07-22', priority: 'high', done: false, addedToTasks: false },
      { id: 'ai-6', task: 'Share deferred designs with stakeholders', owner: 'Alex M.', due: '2026-07-20', priority: 'low', done: true, addedToTasks: false },
    ],
    insights: {
      findings: ['Navigation consolidation will reduce user clicks by ~30%.'],
      risks: ['Prototyping timeline is tight given current sprint load.'],
      decisions: ['Adopt the compact card pattern for all widgets.'],
      openQuestions: ['Does the AI panel need a separate mobile treatment?'],
      followUp: ['Book prototype review slot with PM.'],
    },
    chat: [],
  },
  {
    id: 'doc-3',
    name: 'Engineering All-Hands Transcript.txt',
    type: 'Transcript',
    size: 132000,
    uploadedAt: '2026-07-14T11:00:00Z',
    status: 'Ready',
    source: 'Zoom export',
    tags: ['engineering', 'all-hands', 'transcript'],
    favourite: false,
    wordCount: 6400,
    summary: null,
    actionItems: [],
    insights: { findings: [], risks: [], decisions: [], openQuestions: [], followUp: [] },
    chat: [],
  },
  {
    id: 'doc-4',
    name: 'Customer Research Report.docx',
    type: 'DOCX',
    size: 1870000,
    uploadedAt: '2026-07-12T08:30:00Z',
    status: 'Summarized',
    source: 'SharePoint',
    tags: ['research', 'customer', 'UX'],
    favourite: true,
    wordCount: 8200,
    summary: {
      executive: 'Forty enterprise users were interviewed about productivity pain points. Top issues: context switching, meeting overload, and lack of task prioritisation intelligence. FlowPilot AI is rated above average on assistant responsiveness but below average on onboarding.',
      themes: ['Context switching', 'Meeting overload', 'Task intelligence', 'Onboarding'],
      facts: ['40 enterprise users interviewed', 'Avg NPS 42', 'Top pain: context switching (78% of users)', 'Onboarding rated 3.1/5'],
      dates: [{ label: 'Research conducted', date: '2026-07-01' }, { label: 'Report published', date: '2026-07-12' }],
      entities: ['Customer Success', 'UX Research Team', 'Enterprise segment'],
      confidence: 97,
    },
    actionItems: [
      { id: 'ai-7', task: 'Revise onboarding flow based on findings', owner: 'Product', due: '2026-07-30', priority: 'urgent', done: false, addedToTasks: false },
      { id: 'ai-8', task: 'Run follow-up survey on context-switching tools', owner: 'UX Research', due: '2026-08-10', priority: 'medium', done: false, addedToTasks: false },
    ],
    insights: {
      findings: [
        'Context switching is the #1 productivity blocker across all user segments.',
        'Power users rely on AI suggestions more than calendar integrations.',
        'Onboarding drop-off occurs predominantly on day 3.',
      ],
      risks: ['Low onboarding score could impact Q3 growth targets.'],
      decisions: ['Prioritise onboarding improvements in Q3 roadmap.'],
      openQuestions: ['What specific onboarding step causes the most drop-off?'],
      followUp: ['Share findings with engineering before July 25.'],
    },
    chat: [],
  },
  {
    id: 'doc-5',
    name: 'Sprint 22 Retrospective.docx',
    type: 'DOCX',
    size: 340000,
    uploadedAt: '2026-07-11T17:00:00Z',
    status: 'Ready',
    source: 'Manual upload',
    tags: ['engineering', 'retrospective', 'sprint'],
    favourite: false,
    wordCount: 1400,
    summary: null,
    actionItems: [],
    insights: { findings: [], risks: [], decisions: [], openQuestions: [], followUp: [] },
    chat: [],
  },
  {
    id: 'doc-6',
    name: 'Investor Update — June 2026.pdf',
    type: 'PDF',
    size: 890000,
    uploadedAt: '2026-07-05T10:15:00Z',
    status: 'Summarized',
    source: 'Email attachment',
    tags: ['investor', 'finance', 'june'],
    favourite: false,
    wordCount: 2100,
    summary: {
      executive: 'June investor update reports 28% MoM revenue growth, 3 new enterprise contracts, and a Series B timeline shift to Q4 2026.',
      themes: ['Revenue growth', 'Enterprise sales', 'Series B'],
      facts: ['28% MoM revenue growth', '3 new enterprise contracts', 'Series B now targeting Q4 2026'],
      dates: [{ label: 'Series B target', date: '2026-10-01' }],
      entities: ['Board', 'Finance', 'CEO', 'Series B'],
      confidence: 91,
    },
    actionItems: [
      { id: 'ai-9', task: 'Prepare Series B data room', owner: 'Finance', due: '2026-08-30', priority: 'high', done: false, addedToTasks: false },
    ],
    insights: {
      findings: ['Revenue acceleration is outpacing operational capacity.'],
      risks: ['Series B delay may impact hiring plans.'],
      decisions: ['Proceed with enterprise contract template standardisation.'],
      openQuestions: ['Is the Q4 Series B timeline realistic given current runway?'],
      followUp: ['Align board on hiring freeze policy.'],
    },
    chat: [],
  },
]

export const MOCK_ANSWERS = {
  default: (q) => ({
    text: `Based on the document content, "${q}" relates to the key themes identified during processing. The document references this topic in sections 2 and 4, where relevant data and recommendations are outlined.`,
    citations: ['Section 2 — Overview', 'Section 4 — Recommendations'],
  }),
  onboarding: {
    text: 'The document identifies onboarding as a critical improvement area. Day-3 drop-off is highlighted as the primary churn trigger, with a recommended redesign targeting the initial setup flow and first-week engagement nudges.',
    citations: ['Section 3 — User Pain Points', 'Section 5 — Recommendations'],
  },
  risk: {
    text: 'Key risks identified include timeline conflicts between engineering milestones and enterprise pilot launches, under-resourced enterprise segment, and onboarding scope creep without buffer allocation.',
    citations: ['Section 2 — Risks', 'Appendix A'],
  },
  timeline: {
    text: 'Critical dates: roadmap freeze July 25, engineering kickoff August 1, beta release September 1, Q3 close September 30.',
    citations: ['Section 1 — Schedule'],
  },
  summary: {
    text: 'The executive summary covers the six Q3 initiatives, with primary focus on AI integration, enterprise onboarding, and platform reliability improvements.',
    citations: ['Executive Summary', 'Section 1'],
  },
  action: {
    text: 'Action items include finalising onboarding specs (Sarah R., July 25), scheduling the engineering kickoff (Alex M., July 22), and preparing enterprise pilot materials (Jordan L., August 1).',
    citations: ['Section 6 — Action Items'],
  },
}

export function getMockAnswer(question) {
  const q = question.toLowerCase()
  if (q.includes('onboard')) return MOCK_ANSWERS.onboarding
  if (q.includes('risk') || q.includes('concern')) return MOCK_ANSWERS.risk
  if (q.includes('timeline') || q.includes('date') || q.includes('when')) return MOCK_ANSWERS.timeline
  if (q.includes('summary') || q.includes('overview') || q.includes('about')) return MOCK_ANSWERS.summary
  if (q.includes('action') || q.includes('task') || q.includes('todo')) return MOCK_ANSWERS.action
  return MOCK_ANSWERS.default(question)
}

export function formatFileSize(bytes) {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`
  if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(0)} KB`
  return `${bytes} B`
}

export function readingTime(wordCount) {
  const mins = Math.ceil(wordCount / 238)
  return mins === 1 ? '1 min' : `${mins} mins`
}
