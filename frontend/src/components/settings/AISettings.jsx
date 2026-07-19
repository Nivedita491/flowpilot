import SettingsSection from './SettingsSection'
import { SettingsRow, Select, Toggle } from './SettingsRow'
import { RESPONSE_STYLES, CONTEXT_WINDOWS } from '../../data/settingsData'

const AI_TOGGLES = [
  { key: 'autoSchedule', label: 'Auto-schedule tasks', description: 'Allow AI to schedule tasks into free calendar slots automatically' },
  { key: 'proactiveSuggestions', label: 'Proactive suggestions', description: 'Show AI recommendations without being asked' },
  { key: 'meetingSummaries', label: 'Automatic meeting summaries', description: 'Generate summaries after each meeting ends' },
  { key: 'decisionExplainability', label: 'Show decision reasoning', description: 'Display why AI made each recommendation' },
  { key: 'priorityLearning', label: 'Priority learning', description: 'Let AI learn your priority patterns over time' },
]

export default function AISettings({ prefs, onChange }) {
  return (
    <SettingsSection title="AI Assistant" description="Tune how FlowPilot AI behaves across the app">
      <SettingsRow label="Response style" description="How the AI presents information to you" htmlFor="ai-style">
        <Select id="ai-style" value={prefs.responseStyle} onChange={(v) => onChange('responseStyle', v)} options={RESPONSE_STYLES} />
      </SettingsRow>

      <SettingsRow label="Context window" description="How far back the AI looks when making suggestions" htmlFor="ai-context">
        <Select id="ai-context" value={prefs.contextWindow} onChange={(v) => onChange('contextWindow', v)} options={CONTEXT_WINDOWS} />
      </SettingsRow>

      <div className="border-t border-neutral-100 dark:border-neutral-800 pt-5 space-y-4">
        {AI_TOGGLES.map(({ key, label, description }) => (
          <SettingsRow key={key} label={label} description={description}>
            <Toggle
              id={`ai-${key}`}
              checked={prefs[key]}
              onChange={(v) => onChange(key, v)}
            />
          </SettingsRow>
        ))}
      </div>
    </SettingsSection>
  )
}
