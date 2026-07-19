import { useState } from 'react'
import Drawer from '../ui/Drawer'
import Button from '../ui/Button'

const suggestions = [
  'What are my top priorities today?',
  'Summarize my afternoon meetings',
  'How can I recover time this week?',
  'What tasks can I delegate?',
]

const initialMessages = [
  {
    id: 1,
    role: 'assistant',
    text: "Hi Alex! I'm FlowPilot AI. I can help you plan your day, summarize meetings, prioritize tasks, and find time savings. What would you like to work on?",
  },
]

export default function AssistantDrawer({ open, onClose }) {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')

  const send = (text) => {
    if (!text.trim()) return
    const userMsg = { id: Date.now(), role: 'user', text: text.trim() }
    const aiMsg = {
      id: Date.now() + 1,
      role: 'assistant',
      text: "I'm analyzing your schedule and task list… Here's what I'd suggest based on your current context. (Connect to the backend to get live AI responses.)",
    }
    setMessages((m) => [...m, userMsg, aiMsg])
    setInput('')
  }

  return (
    <Drawer open={open} onClose={onClose} side="right" title="FlowPilot AI" width="w-80">
      <div className="flex flex-col h-full -m-4">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#4f6ef7] text-white rounded-br-sm'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-bl-sm'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <div className="px-4 pb-2 flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-[11px] px-2.5 py-1 rounded-full border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-[#4f6ef7] hover:text-[#4f6ef7] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-800 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send(input)}
            placeholder="Ask FlowPilot…"
            className="flex-1 text-xs px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:border-[#4f6ef7]"
          />
          <Button size="sm" onClick={() => send(input)}>Send</Button>
        </div>
      </div>
    </Drawer>
  )
}
