import { useState, useRef, useEffect, useId } from 'react'
import { useLocation } from 'react-router-dom'
import Drawer from '../ui/Drawer'

const PAGE_CONTEXT = {
  '/': 'Dashboard',
  '/tasks': 'Tasks',
  '/calendar': 'Calendar',
  '/documents': 'Documents',
  '/analytics': 'Analytics',
  '/settings': 'Settings',
}

const SUGGESTIONS_BY_PAGE = {
  '/': [
    "What are my top priorities today?",
    "Plan my day optimally",
    "Summarize my schedule conflicts",
    "What should I defer this week?",
  ],
  '/tasks': [
    "Which tasks should I tackle first?",
    "What tasks are overdue?",
    "Help me prioritize my backlog",
    "Create a task from a description",
  ],
  '/calendar': [
    "Find time for deep work this week",
    "Summarize my afternoon meetings",
    "When is my next conflict?",
    "Block focus time for Q3 roadmap",
  ],
  '/documents': [
    "Summarize the Q3 roadmap",
    "What action items were in my last meeting?",
    "Find documents about onboarding",
    "What decisions were made this week?",
  ],
  '/analytics': [
    "Why was my productivity low Wednesday?",
    "How can I reclaim 2 hours this week?",
    "What's my focus time trend?",
    "When am I most productive?",
  ],
  '/settings': [
    "How do I connect Google Calendar?",
    "Change my notification preferences",
    "What does priority learning do?",
    "Explain the AI response styles",
  ],
}

const MOCK_RESPONSES = {
  priority: "Based on your current tasks, I'd focus on: 1) **Finalize Q3 roadmap document** (urgent, due today), 2) **Review auth PR #214** (high priority, also due today). Everything else can wait until tomorrow.",
  plan: "Here's an optimised plan for today:\n• 9–11 AM: Deep work on Q3 roadmap (your most productive window)\n• 11–11:30 AM: Weekly standup\n• 12–1 PM: Lunch & async review\n• 2–3:30 PM: Auth PR review\n• 3:30–4 PM: Clear inbox",
  conflict: "You have 1 schedule conflict today: **Design review at 12:00** overlaps with your focus block. I recommend moving the focus block to 2–3:30 PM — your next free window.",
  overdue: "You have **6 overdue tasks**. The most critical: Finalize Q3 roadmap (due today, urgent). I recommend scheduling a 90-minute focus block this morning to make progress.",
  focus: "Your most productive window is **9–11 AM**. This week you've averaged 3.5h of focus time daily — above your 3h goal. Thursday was your peak day at 6h.",
  meeting: "This afternoon you have: 1:1 with Sarah at 2 PM (30 min), Code review at 3:30 PM (60 min). Total: 90 min of meetings. I've identified a 90-min gap for focus work from 12–1:30 PM.",
  summary: "This week's summary: 34 tasks completed, 25h of focus time, 11h of meetings. Productivity score: 74/100. Top win: Thursday was your highest-productivity day this quarter.",
  default: (q) => `I've analysed your workspace context for "${q}". Based on your current tasks, calendar, and productivity patterns, here's what I recommend: focus on your highest-priority items first thing in the morning when your energy is at its peak, batch similar tasks together, and protect your identified focus windows from meeting interruptions.`,
}

function getMockResponse(question) {
  const q = question.toLowerCase()
  if (q.includes('priorit') || q.includes('top') || q.includes('first') || q.includes('tackle')) return MOCK_RESPONSES.priority
  if (q.includes('plan') || q.includes('day') || q.includes('schedule') || q.includes('optimis')) return MOCK_RESPONSES.plan
  if (q.includes('conflict') || q.includes('overlap')) return MOCK_RESPONSES.conflict
  if (q.includes('overdue') || q.includes('late') || q.includes('behind')) return MOCK_RESPONSES.overdue
  if (q.includes('focus') || q.includes('productive') || q.includes('deep work') || q.includes('block')) return MOCK_RESPONSES.focus
  if (q.includes('meeting') || q.includes('afternoon') || q.includes('calendar')) return MOCK_RESPONSES.meeting
  if (q.includes('summary') || q.includes('week') || q.includes('report')) return MOCK_RESPONSES.summary
  return MOCK_RESPONSES.default(question)
}

const initialMessages = [
  {
    id: 'init-1',
    role: 'assistant',
    text: "Hi Alex! I'm FlowPilot AI. Ask me anything about your tasks, schedule, documents, or productivity — I'll give you context-aware suggestions based on your current workspace.",
  },
]

export default function AssistantDrawer({ open, onClose }) {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const inputId = useId()
  const location = useLocation()

  const pageContext = PAGE_CONTEXT[location.pathname] || 'FlowPilot'
  const suggestions = SUGGESTIONS_BY_PAGE[location.pathname] || SUGGESTIONS_BY_PAGE['/']

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, loading])

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  const send = (text) => {
    if (!text.trim() || loading) return
    const q = text.trim()
    setInput('')
    setMessages((m) => [...m, { id: Date.now(), role: 'user', text: q }])
    setLoading(true)

    setTimeout(() => {
      const response = getMockResponse(q)
      setMessages((m) => [...m, { id: Date.now() + 1, role: 'assistant', text: response }])
      setLoading(false)
    }, 700 + Math.random() * 600)
  }

  const clearChat = () => {
    setMessages(initialMessages)
    setInput('')
  }

  const showSuggestions = messages.length <= 2 && !loading

  return (
    <Drawer open={open} onClose={onClose} side="right" title="FlowPilot AI" width="w-80 sm:w-96">
      <div className="flex flex-col h-full -m-4">
        {/* Context badge + clear button */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-100 dark:border-neutral-800 shrink-0">
          <span className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
            Context: <span className="font-medium text-neutral-700 dark:text-neutral-300">{pageContext}</span>
          </span>
          {messages.length > 1 && (
            <button
              onClick={clearChat}
              className="text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] rounded"
              aria-label="Clear conversation"
            >
              Clear
            </button>
          )}
        </div>

        {/* Messages */}
        <div
          className="flex-1 overflow-y-auto px-4 py-3 space-y-3 scrollbar-thin min-h-0"
          role="log"
          aria-label="Conversation with FlowPilot AI"
          aria-live="polite"
        >
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.role === 'assistant' && (
                <div className="w-6 h-6 rounded-full bg-[#4f6ef7] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5 mr-2" aria-hidden="true">
                  F
                </div>
              )}
              <div
                className={`max-w-[82%] px-3 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-[#4f6ef7] text-white rounded-br-sm'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-bl-sm'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {loading && (
            <div className="flex justify-start">
              <div className="w-6 h-6 rounded-full bg-[#4f6ef7] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5 mr-2" aria-hidden="true">F</div>
              <div className="bg-neutral-100 dark:bg-neutral-800 rounded-2xl rounded-bl-sm px-4 py-3" aria-label="FlowPilot is thinking">
                <div className="flex gap-1">
                  {[0, 150, 300].map((d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-bounce"
                      style={{ animationDelay: `${d}ms` }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggested questions */}
        {showSuggestions && (
          <div className="px-4 pb-2 flex flex-wrap gap-1.5 shrink-0">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-[11px] px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-[#4f6ef7] hover:text-[#4f6ef7] bg-white dark:bg-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] text-left"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-800 flex gap-2 shrink-0">
          <label htmlFor={inputId} className="sr-only">Message FlowPilot AI</label>
          <input
            id={inputId}
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
            placeholder="Ask FlowPilot…"
            disabled={loading}
            className="flex-1 text-xs px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] disabled:opacity-50 transition-colors"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            aria-label="Send message"
            className="p-2 rounded-lg bg-[#4f6ef7] text-white hover:bg-[#3b5bdb] disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] focus-visible:ring-offset-2 shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m22 2-7 20-4-9-9-4 20-7z"/>
            </svg>
          </button>
        </div>
      </div>
    </Drawer>
  )
}
