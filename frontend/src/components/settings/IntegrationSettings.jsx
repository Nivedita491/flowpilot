import { useState } from 'react'
import SettingsSection from './SettingsSection'

export default function IntegrationSettings({ integrations, onToggle }) {
  const [syncing, setSyncing] = useState(null)

  const handleSync = (id) => {
    setSyncing(id)
    setTimeout(() => setSyncing(null), 1500)
  }

  return (
    <SettingsSection title="Integrations" description="Connect FlowPilot to your existing tools">
      <ul className="space-y-3" role="list">
        {integrations.map((intg) => (
          <li
            key={intg.id}
            className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0 w-8 text-center" role="img" aria-label={intg.name}>{intg.icon}</span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">{intg.name}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{intg.description}</p>
                {intg.connected && intg.lastSync && (
                  <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">Synced {intg.lastSync}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {intg.connected && (
                <button
                  onClick={() => handleSync(intg.id)}
                  disabled={syncing === intg.id}
                  aria-label={`Sync ${intg.name}`}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] disabled:opacity-40"
                >
                  <svg className={`w-3.5 h-3.5 ${syncing === intg.id ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/>
                    <path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>
                  </svg>
                </button>
              )}
              <button
                onClick={() => onToggle(intg.id)}
                aria-label={intg.connected ? `Disconnect ${intg.name}` : `Connect ${intg.name}`}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
                  intg.connected
                    ? 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:border-red-300 hover:text-red-600 dark:hover:text-red-400'
                    : 'bg-[#4f6ef7] text-white border-[#4f6ef7] hover:bg-[#3b5bdb]'
                }`}
              >
                {intg.connected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </SettingsSection>
  )
}
