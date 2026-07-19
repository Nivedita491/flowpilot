import { useState } from 'react'
import ProfileSettings from '../components/settings/ProfileSettings'
import NotificationSettings from '../components/settings/NotificationSettings'
import AppearanceSettings from '../components/settings/AppearanceSettings'
import IntegrationSettings from '../components/settings/IntegrationSettings'
import AISettings from '../components/settings/AISettings'
import AccountSettings from '../components/settings/AccountSettings'
import {
  initialProfile,
  initialNotifications,
  initialAppearance,
  integrations as initialIntegrations,
  initialAiPreferences,
  planInfo,
} from '../data/settingsData'

const SECTIONS = [
  { id: 'profile', label: 'Profile' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'appearance', label: 'Appearance' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'ai', label: 'AI Assistant' },
  { id: 'account', label: 'Account & Plan' },
]

export default function Settings({ darkMode, onToggleDark }) {
  const [activeSection, setActiveSection] = useState('profile')
  const [profile, setProfile] = useState(initialProfile)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [appearance, setAppearance] = useState(initialAppearance)
  const [integrations, setIntegrations] = useState(initialIntegrations)
  const [aiPrefs, setAiPrefs] = useState(initialAiPreferences)
  const [profileSaved, setProfileSaved] = useState(false)

  const updateProfile = (key, value) => setProfile((p) => ({ ...p, [key]: value }))

  const saveProfile = () => {
    setProfileSaved(true)
    setTimeout(() => setProfileSaved(false), 2500)
  }

  const updateNotifications = (group, key, value) =>
    setNotifications((n) => ({ ...n, [group]: { ...n[group], [key]: value } }))

  const updateAppearance = (key, value) => setAppearance((a) => ({ ...a, [key]: value }))

  const toggleIntegration = (id) =>
    setIntegrations((list) => list.map((i) => i.id === id ? { ...i, connected: !i.connected, lastSync: !i.connected ? 'Just now' : null } : i))

  const updateAiPrefs = (key, value) => setAiPrefs((p) => ({ ...p, [key]: value }))

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Settings</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">Manage your account, preferences, and integrations</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Sidebar nav */}
        <nav
          aria-label="Settings sections"
          className="w-full lg:w-44 shrink-0 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden lg:sticky lg:top-4"
        >
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              aria-current={activeSection === s.id ? 'page' : undefined}
              className={`w-full text-left px-4 py-3 text-sm transition-colors border-b border-neutral-100 dark:border-neutral-800 last:border-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4f6ef7] ${
                activeSection === s.id
                  ? 'bg-[#4f6ef7]/5 text-[#4f6ef7] font-medium border-l-2 border-l-[#4f6ef7]'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        {/* Section content */}
        <div className="flex-1 min-w-0">
          {activeSection === 'profile' && (
            <ProfileSettings
              profile={profile}
              onChange={updateProfile}
              onSave={saveProfile}
              saved={profileSaved}
            />
          )}
          {activeSection === 'notifications' && (
            <NotificationSettings
              notifications={notifications}
              onChange={updateNotifications}
            />
          )}
          {activeSection === 'appearance' && (
            <AppearanceSettings
              appearance={appearance}
              onChange={updateAppearance}
              darkMode={darkMode}
              onToggleDark={onToggleDark}
            />
          )}
          {activeSection === 'integrations' && (
            <IntegrationSettings
              integrations={integrations}
              onToggle={toggleIntegration}
            />
          )}
          {activeSection === 'ai' && (
            <AISettings prefs={aiPrefs} onChange={updateAiPrefs} />
          )}
          {activeSection === 'account' && (
            <AccountSettings planInfo={planInfo} />
          )}
        </div>
      </div>
    </div>
  )
}
