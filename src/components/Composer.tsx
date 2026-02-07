import { useState, useRef, useCallback, useEffect } from 'react';
import { checkTone } from '../engine/rules';

interface ComposerProps {
  enabled: boolean;
  onSend: (text: string) => void;
  onSuggestionOffered: () => void;
  onSuggestionAccepted: (originalLength: number, acceptedLength: number) => void;
}

const MIN_CHARS = 8;

export default function Composer({
  enabled,
  onSend,
  onSuggestionOffered,
}: ComposerProps) {
  const [draft, setDraft] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [dismissed, setDismissed] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const offeredFor = useRef<string | null>(null);

  // Check tone when draft changes
  useEffect(() => {
    if (!enabled || draft.trim().length < MIN_CHARS) {
      setSuggestions([]);
      return;
    }

    const result = checkTone(draft);
    if (result.hasSuggestions) {
      setSuggestions(result.suggestions);
      if (offeredFor.current !== draft) {
        offeredFor.current = draft;
        onSuggestionOffered();
      }
    } else {
      setSuggestions([]);
    }
  }, [draft, enabled, onSuggestionOffered]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    setDismissed(false);
  }, []);

  const handleSend = useCallback(() => {
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft('');
    setSuggestions([]);
    setDismissed(false);
    offeredFor.current = null;
  }, [draft, onSend]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const showSuggestions = enabled && !dismissed && suggestions.length > 0;

  return (
    <div className="border-t border-gray-700 bg-gray-900 p-4">
      {/* Suggestions */}
      {showSuggestions && (
        <div className="mb-3 p-3 bg-yellow-900/30 border border-yellow-700 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-yellow-400 uppercase">
              Tone Suggestions
            </span>
            <button
              onClick={() => setDismissed(true)}
              className="text-gray-400 hover:text-white text-sm"
            >
              &times;
            </button>
          </div>
          <ul className="space-y-1">
            {suggestions.map((s, i) => (
              <li key={i} className="text-sm text-yellow-200">
                • {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Input area */}
      <div className="flex gap-3">
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={enabled ? "Type a message... (tone helper active)" : "Type a message..."}
          rows={2}
          className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-600 resize-none outline-none focus:border-blue-500"
        />
        <button
          onClick={handleSend}
          disabled={!draft.trim()}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            draft.trim()
              ? 'bg-green-600 text-white hover:bg-green-500'
              : 'bg-gray-700 text-gray-400'
          }`}
        >
          Send
        </button>
      </div>
    </div>
  );
}
