import { useState } from 'react'
import SettingsSection from './SettingsSection'

export default function AccountSettings({ planInfo }) {
  const [exportDone, setExportDone] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)

  const storagePercent = Math.round((planInfo.storage.used / planInfo.storage.total) * 100)
  const requestsPercent = Math.round((planInfo.aiRequests.used / planInfo.aiRequests.total) * 100)

  const handleExport = () => {
    setExportDone(true)
    setTimeout(() => setExportDone(false), 3000)
  }

  return (
    <SettingsSection title="Account & Plan" description="Manage your subscription, data, and account">
      {/* Plan */}
      <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-[#4f6ef7]/5 border border-[#4f6ef7]/20">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-bold text-neutral-900 dark:text-neutral-100">FlowPilot {planInfo.plan}</span>
            <span className="px-2 py-0.5 text-xs rounded-full bg-[#4f6ef7] text-white font-medium">Current plan</span>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            {planInfo.seats} seat · Renews {new Date(planInfo.renewal).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <button className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#4f6ef7] text-[#4f6ef7] hover:bg-[#4f6ef7] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] shrink-0">
          Upgrade
        </button>
      </div>

      {/* Usage */}
      <div className="space-y-3">
        <UsageBar
          label="Storage"
          used={planInfo.storage.used}
          total={planInfo.storage.total}
          unit={planInfo.storage.unit}
          percent={storagePercent}
        />
        <UsageBar
          label="AI requests"
          used={planInfo.aiRequests.used}
          total={planInfo.aiRequests.total}
          unit={planInfo.aiRequests.unit}
          percent={requestsPercent}
        />
      </div>

      {/* Data & Privacy */}
      <div className="border-t border-neutral-100 dark:border-neutral-800 pt-5">
        <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-3">Privacy &amp; Data</p>
        <div className="space-y-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300 hover:text-[#4f6ef7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] rounded"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            {exportDone ? '✓ Data export requested' : 'Export my data'}
          </button>
          {exportDone && (
            <p role="status" aria-live="polite" className="text-xs text-green-600 dark:text-green-400 ml-6">
              Your data export will be emailed within 24 hours.
            </p>
          )}
        </div>
      </div>

      {/* Danger zone */}
      <div className="border-t border-neutral-100 dark:border-neutral-800 pt-5">
        <p className="text-xs font-semibold text-red-500 uppercase tracking-wide mb-3">Danger zone</p>
        {!deleteConfirm ? (
          <button
            onClick={() => setDeleteConfirm(true)}
            className="px-4 py-2 text-sm rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            Delete account
          </button>
        ) : (
          <div className="p-4 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/10" role="alert">
            <p className="text-sm font-medium text-red-700 dark:text-red-400 mb-2">Are you sure? This cannot be undone.</p>
            <p className="text-xs text-red-600 dark:text-red-500 mb-3">All your data, documents, tasks, and settings will be permanently deleted.</p>
            <div className="flex gap-2">
              <button
                onClick={() => setDeleteConfirm(false)}
                className="px-3 py-1.5 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
              >
                Cancel
              </button>
              <button
                onClick={() => setDeleteConfirm(false)}
                className="px-3 py-1.5 text-xs rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Yes, delete my account
              </button>
            </div>
          </div>
        )}
      </div>
    </SettingsSection>
  )
}

function UsageBar({ label, used, total, unit, percent }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="text-neutral-600 dark:text-neutral-400">{label}</span>
        <span className="text-neutral-700 dark:text-neutral-300 font-medium">{used} / {total} {unit}</span>
      </div>
      <div
        className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-full h-2 overflow-hidden"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label} usage: ${percent}%`}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${percent > 80 ? 'bg-red-500' : 'bg-[#4f6ef7]'}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
