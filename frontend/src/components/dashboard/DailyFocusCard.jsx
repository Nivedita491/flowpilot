import { useState } from 'react'
import Card from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import Button from '../ui/Button'

export default function DailyFocusCard({ focus }) {
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState(focus.progress)

  const handleToggle = () => {
    setRunning((r) => !r)
    if (!running) {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) { clearInterval(interval); return 100 }
          return p + 1
        })
      }, 300)
    }
  }

  return (
    <Card>
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">Daily Focus</p>
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 leading-snug">{focus.goal}</p>
        </div>
        <span className="shrink-0 text-xs text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded-md">{focus.duration}</span>
      </div>
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <ProgressBar value={progress} />
      </div>
      <Button
        variant={running ? 'secondary' : 'primary'}
        size="sm"
        onClick={handleToggle}
      >
        {running ? (
          <>
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Pause session
          </>
        ) : (
          <>
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Start focus session
          </>
        )}
      </Button>
    </Card>
  )
}
