import { useId } from 'react'
import SettingsSection from './SettingsSection'
import { SettingsRow, Select, TextInput } from './SettingsRow'
import { TIMEZONES, LANGUAGES, WEEK_STARTS } from '../../data/settingsData'

export default function ProfileSettings({ profile, onChange, onSave, saved }) {
  const nameId = useId()
  const emailId = useId()
  const roleId = useId()
  const companyId = useId()
  const tzId = useId()
  const langId = useId()
  const weekId = useId()
  const startId = useId()
  const endId = useId()

  return (
    <SettingsSection title="Profile" description="Your personal information and work preferences">
      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-[#4f6ef7] flex items-center justify-center text-white text-lg font-bold shrink-0" aria-label={`Avatar for ${profile.name}`}>
          {profile.avatarInitials}
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">{profile.name}</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{profile.role} at {profile.company}</p>
          <button className="mt-1.5 text-xs text-[#4f6ef7] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] rounded">
            Change avatar
          </button>
        </div>
      </div>

      <div className="border-t border-neutral-100 dark:border-neutral-800 pt-5 space-y-4">
        <SettingsRow label="Full name" htmlFor={nameId}>
          <TextInput id={nameId} value={profile.name} onChange={(v) => onChange('name', v)} placeholder="Your name" />
        </SettingsRow>
        <SettingsRow label="Email address" htmlFor={emailId}>
          <TextInput id={emailId} value={profile.email} onChange={(v) => onChange('email', v)} type="email" placeholder="you@example.com" />
        </SettingsRow>
        <SettingsRow label="Job title" htmlFor={roleId}>
          <TextInput id={roleId} value={profile.role} onChange={(v) => onChange('role', v)} placeholder="e.g. Product Manager" />
        </SettingsRow>
        <SettingsRow label="Company" htmlFor={companyId}>
          <TextInput id={companyId} value={profile.company} onChange={(v) => onChange('company', v)} placeholder="Company name" />
        </SettingsRow>
      </div>

      <div className="border-t border-neutral-100 dark:border-neutral-800 pt-5 space-y-4">
        <SettingsRow label="Timezone" htmlFor={tzId}>
          <Select id={tzId} value={profile.timezone} onChange={(v) => onChange('timezone', v)} options={TIMEZONES} />
        </SettingsRow>
        <SettingsRow label="Language" htmlFor={langId}>
          <Select id={langId} value={profile.language} onChange={(v) => onChange('language', v)} options={LANGUAGES} />
        </SettingsRow>
        <SettingsRow label="Week starts on" htmlFor={weekId}>
          <Select id={weekId} value={profile.weekStart} onChange={(v) => onChange('weekStart', v)} options={WEEK_STARTS} />
        </SettingsRow>
        <SettingsRow label="Work hours" description="Your typical working hours for scheduling">
          <div className="flex items-center gap-2">
            <input
              id={startId}
              type="time"
              value={profile.workHoursStart}
              onChange={(e) => onChange('workHoursStart', e.target.value)}
              aria-label="Work hours start"
              className="px-3 py-2 text-sm bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
            />
            <span className="text-sm text-neutral-500">to</span>
            <input
              id={endId}
              type="time"
              value={profile.workHoursEnd}
              onChange={(e) => onChange('workHoursEnd', e.target.value)}
              aria-label="Work hours end"
              className="px-3 py-2 text-sm bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-800 dark:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7]"
            />
          </div>
        </SettingsRow>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={onSave}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-[#4f6ef7] text-white hover:bg-[#3b5bdb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] focus-visible:ring-offset-2"
        >
          Save changes
        </button>
        {saved && (
          <span role="status" aria-live="polite" className="text-sm text-green-600 dark:text-green-400 font-medium">
            ✓ Saved
          </span>
        )}
      </div>
    </SettingsSection>
  )
}
