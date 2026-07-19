import SettingsSection from './SettingsSection'
import { SettingsRow, Select, Toggle } from './SettingsRow'
import { FONT_SCALES } from '../../data/settingsData'

const THEMES = [
  { value: 'light', label: 'Light', preview: 'bg-white border-neutral-200' },
  { value: 'dark', label: 'Dark', preview: 'bg-neutral-900 border-neutral-700' },
  { value: 'system', label: 'System', preview: 'bg-gradient-to-r from-white to-neutral-900 border-neutral-400' },
]

export default function AppearanceSettings({ appearance, onChange, darkMode, onToggleDark }) {
  return (
    <SettingsSection title="Appearance" description="Customise how FlowPilot looks and feels">
      {/* Theme picker */}
      <div>
        <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-3">Theme</p>
        <div role="group" aria-label="Theme selection" className="flex flex-wrap gap-3">
          {THEMES.map((t) => {
            const isActive = appearance.theme === t.value
            return (
              <button
                key={t.value}
                onClick={() => {
                  onChange('theme', t.value)
                  if (t.value === 'dark' && !darkMode) onToggleDark()
                  if (t.value === 'light' && darkMode) onToggleDark()
                }}
                aria-pressed={isActive}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f6ef7] ${
                  isActive
                    ? 'border-[#4f6ef7] bg-[#4f6ef7]/5'
                    : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                }`}
              >
                <div className={`w-16 h-10 rounded-lg border-2 ${t.preview}`} aria-hidden="true" />
                <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="border-t border-neutral-100 dark:border-neutral-800 pt-5 space-y-4">
        <SettingsRow label="Font size" htmlFor="font-scale-select">
          <Select id="font-scale-select" value={appearance.fontScale} onChange={(v) => onChange('fontScale', v)} options={FONT_SCALES} />
        </SettingsRow>
        <SettingsRow label="Compact mode" description="Reduce spacing and padding throughout the UI">
          <Toggle
            id="compact-mode"
            checked={appearance.compactMode}
            onChange={(v) => onChange('compactMode', v)}
          />
        </SettingsRow>
        <SettingsRow label="Reduce motion" description="Disable animations and transitions">
          <Toggle
            id="reduce-motion"
            checked={appearance.animationsReduced}
            onChange={(v) => onChange('animationsReduced', v)}
          />
        </SettingsRow>
      </div>
    </SettingsSection>
  )
}
