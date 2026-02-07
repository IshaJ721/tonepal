import type { Metrics, HistoryEntry } from '../engine/types';
import { hasApiKey } from '../engine/groqClient';

interface SettingsPageProps {
  enabled: boolean;
  privacyMode: boolean;
  onToggleEnabled: () => void;
  onTogglePrivacy: () => void;
  metrics: Metrics;
  history: HistoryEntry[];
  onReset: () => void;
}

export default function SettingsPage({
  enabled,
  privacyMode,
  onToggleEnabled,
  onTogglePrivacy,
  metrics,
  history,
  onReset,
}: SettingsPageProps) {
  const apiAvailable = hasApiKey();

  return (
    <div className="flex-1 overflow-y-auto p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slack-white mb-1">Settings</h1>
      <p className="text-sm text-slack-text-dim mb-8">
        Configure TonePal behavior and manage demo data.
      </p>

      {/* API status */}
      <section className="mb-8">
        <h2 className="text-sm font-semibold text-slack-text-dim uppercase tracking-wide mb-4">Groq API</h2>
        <div className={`rounded-lg border p-4 text-sm ${
          apiAvailable
            ? 'bg-emerald-900/20 border-emerald-800 text-emerald-300'
            : 'bg-amber-900/20 border-amber-800 text-amber-300'
        }`}>
          {apiAvailable ? (
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
              API key configured. AI suggestions are active.
            </div>
          ) : (
            <div>
              <p className="mb-2">No API key found. Add one to enable AI suggestions:</p>
              <ol className="list-decimal list-inside space-y-1 text-xs text-amber-300/80 ml-1">
                <li>Get a free key from <span className="font-medium text-amber-200">console.groq.com</span></li>
                <li>Create a <code className="bg-amber-900/50 px-1 rounded">.env</code> file in the project root</li>
                <li>Add: <code className="bg-amber-900/50 px-1 rounded">VITE_GROQ_API_KEY=your_key_here</code></li>
                <li>Restart the dev server</li>
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* Toggles */}
      <section className="mb-8">
        <h2 className="text-sm font-semibold text-slack-text-dim uppercase tracking-wide mb-4">Preferences</h2>
        <div className="space-y-4">
          <SettingToggle
            label="Professional Helper"
            description="When enabled, TonePal sends your drafts to Groq AI and suggests professional alternatives."
            checked={enabled}
            onChange={onToggleEnabled}
            activeColor="bg-blue-600"
          />
          <SettingToggle
            label="Strict Privacy Mode"
            description="When enabled, no draft text or message content is stored anywhere. Only anonymous counters (offered/accepted) are saved."
            checked={privacyMode}
            onChange={onTogglePrivacy}
            activeColor="bg-emerald-600"
          />
        </div>
      </section>

      {/* Metrics */}
      <section className="mb-8">
        <h2 className="text-sm font-semibold text-slack-text-dim uppercase tracking-wide mb-4">Session Metrics</h2>
        <div className="bg-slack-sidebar rounded-lg border border-slack-border p-4 grid grid-cols-3 gap-4">
          <MetricCard label="Offered" value={metrics.offered} />
          <MetricCard label="Accepted" value={metrics.accepted} />
          <MetricCard label="Helper Off" value={metrics.toggledOff} />
        </div>
      </section>

      {/* History (metadata only) */}
      {!privacyMode && history.length > 0 && (
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-slack-text-dim uppercase tracking-wide mb-4">
            Recent Rewrites (metadata only)
          </h2>
          <div className="bg-slack-sidebar rounded-lg border border-slack-border overflow-hidden">
            {history.map((entry, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-4 py-2.5 border-b border-slack-border last:border-b-0 text-sm"
              >
                <span className="text-slack-text-dim text-xs">
                  {new Date(entry.at).toLocaleTimeString()}
                </span>
                <span className="text-red-400/80">{entry.originalLength} chars</span>
                <span className="text-slack-text-dim">&rarr;</span>
                <span className="text-green-400/80">{entry.acceptedLength} chars</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-slack-text-dim mt-2">
            Only character counts are stored. No message text is saved, even with privacy mode off.
          </p>
        </section>
      )}

      {privacyMode && (
        <section className="mb-8">
          <div className="bg-emerald-900/30 border border-emerald-800 rounded-lg p-4 text-sm text-emerald-300">
            Strict Privacy Mode is on. No message content is stored. Only aggregate counts are saved.
          </div>
        </section>
      )}

      {/* Data */}
      <section>
        <h2 className="text-sm font-semibold text-slack-text-dim uppercase tracking-wide mb-4">Data Management</h2>
        <div className="bg-slack-sidebar rounded-lg border border-slack-border p-4">
          <p className="text-xs text-slack-text-dim mb-3">
            Settings and metrics are stored in your browser&apos;s localStorage. Drafts are sent to Groq for analysis but are not stored locally.
          </p>
          <button
            onClick={onReset}
            className="px-4 py-2 text-sm font-medium bg-red-600/80 text-white rounded hover:bg-red-600 transition-colors"
          >
            Reset All Demo Data
          </button>
        </div>
      </section>
    </div>
  );
}

function SettingToggle({
  label,
  description,
  checked,
  onChange,
  activeColor,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
  activeColor: string;
}) {
  return (
    <div className="bg-slack-sidebar rounded-lg border border-slack-border p-4 flex items-start gap-4">
      <div className="flex-1">
        <h3 className="text-sm font-medium text-slack-white">{label}</h3>
        <p className="text-xs text-slack-text-dim mt-0.5">{description}</p>
      </div>
      <button onClick={onChange} className="flex-shrink-0 mt-0.5">
        <div
          className={`w-10 h-5 rounded-full relative transition-colors ${
            checked ? activeColor : 'bg-slack-border'
          }`}
        >
          <div
            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
              checked ? 'translate-x-5' : 'translate-x-0.5'
            }`}
          />
        </div>
      </button>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-center">
      <div className="text-2xl font-bold text-slack-white">{value}</div>
      <div className="text-xs text-slack-text-dim">{label}</div>
    </div>
  );
}
