import { useState, useRef, useEffect } from 'react'
import { getMockAnswer } from '../../data/documentsData'

const SUGGESTED = [
  'What are the main risks?',
  'What action items were identified?',
  'Summarise the key decisions',
  'What are the important dates and deadlines?',
  'What is this document about?',
]

export default function DocumentChat({ doc, onUpdateChat }) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const inputId = `doc-chat-${doc.id}`

  const messages = doc.chat || []

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, loading])

  const send = (question) => {
    if (!question.trim() || loading) return
    const userMsg = { role: 'user', text: question.trim() }
    onUpdateChat(doc.id, [...messages, userMsg])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      const { text, citations } = getMockAnswer(question)
      const assistantMsg = { role: 'assistant', text, citations }
      onUpdateChat(doc.id, [...messages, userMsg, assistantMsg])
      setLoading(false)
    }, 900 + Math.random() * 600)
  }

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Suggested questions */}
      {messages.length === 0 && (
        <div className="mb-4">
          <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">Suggested questions</p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-900 hover:border-[#4f6ef7] hover:text-[#4f6ef7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message history */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-3 min-h-0 max-h-64 pr-1" aria-live="polite" aria-label="Chat conversation">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
              msg.role === 'user'
                ? 'bg-[#4f6ef7] text-white rounded-br-sm'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-bl-sm'
            }`}>
              <p className="leading-relaxed">{msg.text}</p>
              {msg.citations?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {msg.citations.map((c) => (
                    <span key={c} className="px-1.5 py-0.5 text-xs rounded bg-white/20 dark:bg-neutral-700/50 text-white/80 dark:text-neutral-400">
                      📄 {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-neutral-100 dark:bg-neutral-800 rounded-2xl rounded-bl-sm px-4 py-3" aria-label="FlowPilot is thinking">
              <div className="flex gap-1">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2 items-center border-t border-neutral-100 dark:border-neutral-800 pt-3">
        <label htmlFor={inputId} className="sr-only">Ask a question about this document</label>
        <input
          id={inputId}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
          placeholder="Ask anything about this document…"
          disabled={loading}
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] disabled:opacity-50"
        />
        <button
          onClick={() => send(input)}
          disabled={!input.trim() || loading}
          aria-label="Send message"
          className="p-2 rounded-lg bg-[#4f6ef7] text-white hover:bg-[#3b5bdb] disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] focus-visible:ring-offset-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m22 2-7 20-4-9-9-4 20-7z"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
