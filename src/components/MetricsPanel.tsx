import type { Metrics } from '../engine/types';

interface MetricsPanelProps {
  metrics: Metrics;
}

export default function MetricsPanel({ metrics }: MetricsPanelProps) {
  return (
    <div className="w-52 flex-shrink-0 bg-slack-bg border-l border-slack-border p-4 hidden lg:flex flex-col">
      <h3 className="text-xs font-semibold text-slack-text-dim uppercase tracking-wide mb-4">
        Session Stats
      </h3>
      <div className="space-y-4">
        <Stat label="Suggestions offered" value={metrics.offered} color="text-violet-400" />
        <Stat label="Suggestions accepted" value={metrics.accepted} color="text-green-400" />
        <Stat label="Helper toggled off" value={metrics.toggledOff} color="text-amber-400" />
        {metrics.offered > 0 && (
          <div className="pt-3 border-t border-slack-border">
            <Stat
              label="Acceptance rate"
              value={`${Math.round((metrics.accepted / metrics.offered) * 100)}%`}
              color="text-blue-400"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
      <div className="text-[11px] text-slack-text-dim">{label}</div>
    </div>
  );
}
