import type { RiskLevel } from '../engine/types';

interface SuggestionPopoverProps {
  rewrites: string[];
  risk: RiskLevel;
  loading: boolean;
  error: string | null;
  onAccept: (rewrite: string) => void;
  onDismiss: () => void;
  onRefresh: () => void;
}

const RISK_CONFIG: Record<RiskLevel, { label: string; color: string; bg: string }> = {
  low: { label: 'Low risk', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  medium: { label: 'Medium risk', color: 'text-amber-700', bg: 'bg-amber-50' },
  high: { label: 'High risk', color: 'text-red-700', bg: 'bg-red-50' },
};

export default function SuggestionPopover({ rewrites, risk, loading, error, onAccept, onDismiss, onRefresh }: SuggestionPopoverProps) {
  const riskStyle = RISK_CONFIG[risk];

  return (
    <div className="absolute bottom-full left-4 mb-2 z-50 animate-fade-in">
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3 max-w-md min-w-[280px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-violet-700 bg-violet-100 px-2 py-0.5 rounded-full">
              AI Suggestion
            </span>
            {!loading && !error && rewrites.length > 0 && (
              <span className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full ${riskStyle.color} ${riskStyle.bg}`}>
                {riskStyle.label}
              </span>
            )}
          </div>
          <button
            onClick={onDismiss}
            className="text-gray-400 hover:text-gray-600 text-lg leading-none ml-2 w-5 h-5 flex items-center justify-center rounded hover:bg-gray-100"
            aria-label="Dismiss"
          >
            &times;
          </button>
        </div>

        {loading && (
          <div className="flex items-center gap-2 py-3 text-sm text-gray-500">
            <span className="inline-block w-4 h-4 border-2 border-violet-400 border-t-transparent rounded-full animate-spin" />
            Checking tone...
          </div>
        )}

        {error && !loading && (
          <p className="text-xs text-gray-400 py-2">{error}</p>
        )}

        {!loading && !error && rewrites.length > 0 && (
          <>
            <p className="text-xs text-gray-500 mb-2">Try an alternative?</p>
            <div className="space-y-1.5">
              {rewrites.map((rw, i) => (
                <button
                  key={i}
                  onClick={() => onAccept(rw)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-800 bg-gray-50 hover:bg-violet-50 hover:text-violet-900 rounded-md border border-gray-200 hover:border-violet-300 transition-colors leading-relaxed"
                >
                  {rw}
                </button>
              ))}
            </div>
            {/* Refresh button */}
            <button
              onClick={onRefresh}
              className="mt-2 flex items-center gap-1.5 text-xs text-gray-400 hover:text-violet-600 transition-colors"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M20.49 9A9 9 0 015.64 5.64L4 4m16 16l-1.64-1.64A9 9 0 014.51 15" />
              </svg>
              Get different suggestions
            </button>
          </>
        )}
      </div>
      {/* Arrow */}
      <div className="ml-8 w-3 h-3 bg-white border-b border-r border-gray-200 transform rotate-45 -mt-1.5" />
    </div>
  );
}
