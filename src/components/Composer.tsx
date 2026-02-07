import { useState, useRef, useCallback, useEffect } from 'react';
import { analyzeWithGroq, hasApiKey, clearCache } from '../engine/groqClient';
import type { AISuggestionResult } from '../engine/types';
import SuggestionPopover from './SuggestionPopover';
import EmojiPicker from './EmojiPicker';

interface ComposerProps {
  enabled: boolean;
  onSend: (text: string) => void;
  onSuggestionOffered: () => void;
  onSuggestionAccepted: (originalLength: number, acceptedLength: number) => void;
}

const MIN_CHARS = 12;
const DEBOUNCE_MS = 800;
const UNDO_SECONDS = 5;

export default function Composer({
  enabled,
  onSend,
  onSuggestionOffered,
  onSuggestionAccepted,
}: ComposerProps) {
  const [draft, setDraft] = useState('');
  const [result, setResult] = useState<AISuggestionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [previousDraft, setPreviousDraft] = useState<string | null>(null);
  const [undoCountdown, setUndoCountdown] = useState(0);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortCtrl = useRef<AbortController | null>(null);
  const offeredFor = useRef<string | null>(null);
  const undoTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const draftRef = useRef(draft);
  draftRef.current = draft;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const apiAvailable = hasApiKey();

  // ── Groq call ──────────────────────────────────────────────
  const callGroq = useCallback(async (text: string) => {
    abortCtrl.current?.abort();
    const ctrl = new AbortController();
    abortCtrl.current = ctrl;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await analyzeWithGroq(text, ctrl.signal);
      if (ctrl.signal.aborted) return;

      if (res.kind === 'suggestions' && res.rewrites.length > 0) {
        setResult(res);
        setDismissed(false);
        if (offeredFor.current !== text) {
          offeredFor.current = text;
          onSuggestionOffered();
        }
      } else {
        setResult(null);
      }
      setError(null);
    } catch (err: unknown) {
      if (ctrl.signal.aborted) return;
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setResult(null);
      const msg = err instanceof Error ? err.message : '';
      setError(msg === 'NO_KEY' ? null : 'No suggestion available');
    } finally {
      if (!ctrl.signal.aborted) setLoading(false);
    }
  }, [onSuggestionOffered]);

  // ── Debounced auto-analysis ────────────────────────────────
  useEffect(() => {
    if (!enabled || !apiAvailable) return;
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    if (draft.trim().length < MIN_CHARS) {
      setResult(null);
      setLoading(false);
      return;
    }

    debounceTimer.current = setTimeout(() => {
      const current = draftRef.current.trim();
      if (enabledRef.current && current.length >= MIN_CHARS) {
        callGroq(draftRef.current);
      }
    }, DEBOUNCE_MS);

    return () => { if (debounceTimer.current) clearTimeout(debounceTimer.current); };
  }, [draft, enabled, apiAvailable, callGroq]);

  useEffect(() => {
    if (!enabled) {
      abortCtrl.current?.abort();
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      setResult(null);
      setLoading(false);
      setError(null);
    }
  }, [enabled]);

  // Cleanup undo timer on unmount
  useEffect(() => {
    return () => {
      if (undoTimer.current) clearInterval(undoTimer.current);
    };
  }, []);

  // ── Handlers ───────────────────────────────────────────────
  const handleCheckTone = useCallback(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    setDismissed(false);
    callGroq(draftRef.current);
  }, [callGroq]);

  const handleRefresh = useCallback(() => {
    clearCache();
    setDismissed(false);
    callGroq(draftRef.current);
  }, [callGroq]);

  const clearUndoTimer = useCallback(() => {
    if (undoTimer.current) {
      clearInterval(undoTimer.current);
      undoTimer.current = null;
    }
    setUndoCountdown(0);
    setPreviousDraft(null);
  }, []);

  const handleAccept = useCallback((rewrite: string) => {
    const origLen = draftRef.current.length;
    const origDraft = draftRef.current;

    // Clear any existing undo timer
    clearUndoTimer();

    // Save the previous draft for undo
    setPreviousDraft(origDraft);
    setDraft(rewrite);
    setResult(null);
    setDismissed(false);
    offeredFor.current = null;
    onSuggestionAccepted(origLen, rewrite.length);
    textareaRef.current?.focus();

    // Start the undo countdown
    setUndoCountdown(UNDO_SECONDS);
    undoTimer.current = setInterval(() => {
      setUndoCountdown((prev) => {
        if (prev <= 1) {
          clearUndoTimer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [onSuggestionAccepted, clearUndoTimer]);

  const handleUndo = useCallback(() => {
    if (previousDraft !== null) {
      setDraft(previousDraft);
      clearUndoTimer();
      textareaRef.current?.focus();
    }
  }, [previousDraft, clearUndoTimer]);

  const handleDismiss = useCallback(() => {
    setResult(null);
    setDismissed(true);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    setDismissed(false);
  }, []);

  const handleSend = useCallback(() => {
    const text = draftRef.current.trim();
    if (!text) return;
    onSend(text);
    abortCtrl.current?.abort();
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    clearUndoTimer();
    setDraft('');
    setResult(null);
    setLoading(false);
    setDismissed(false);
    offeredFor.current = null;
  }, [onSend, clearUndoTimer]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  // ── Formatting helpers ─────────────────────────────────────
  const wrapSelection = useCallback((before: string, after: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const text = draftRef.current;
    const selected = text.slice(start, end);
    const replacement = before + (selected || 'text') + after;
    const newDraft = text.slice(0, start) + replacement + text.slice(end);
    setDraft(newDraft);
    // Restore focus and place cursor after the wrapped text
    requestAnimationFrame(() => {
      ta.focus();
      const cursorPos = start + replacement.length;
      ta.setSelectionRange(cursorPos, cursorPos);
    });
  }, []);

  const insertEmoji = useCallback((emoji: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const text = draftRef.current;
    const newDraft = text.slice(0, start) + emoji + text.slice(start);
    setDraft(newDraft);
    requestAnimationFrame(() => {
      ta.focus();
      const pos = start + emoji.length;
      ta.setSelectionRange(pos, pos);
    });
  }, []);

  const showPopover = enabled && !dismissed && (loading || !!error || (result !== null && result.rewrites.length > 0));

  const placeholder = enabled && apiAvailable
    ? 'Message this channel... (AI checks your tone as you type)'
    : 'Message this channel...';

  return (
    <div className="relative border-t border-slack-border bg-slack-bg px-5 py-3">
      {/* Suggestion popover */}
      {showPopover && (
        <SuggestionPopover
          rewrites={result?.rewrites ?? []}
          risk={result?.risk ?? 'medium'}
          loading={loading}
          error={error}
          onAccept={handleAccept}
          onDismiss={handleDismiss}
          onRefresh={handleRefresh}
        />
      )}

      {/* API key warning */}
      {!apiAvailable && enabled && (
        <div className="mb-2 px-3 py-1.5 rounded bg-amber-900/30 border border-amber-800 text-xs text-amber-300">
          Add Groq API key to enable AI suggestions. Set <code className="bg-amber-900/50 px-1 rounded">VITE_GROQ_API_KEY</code> in your <code className="bg-amber-900/50 px-1 rounded">.env</code> file.
        </div>
      )}

      {/* Composer area */}
      <div className="rounded-lg border border-slack-border bg-slack-composer overflow-visible">
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={2}
          className="w-full bg-transparent text-[15px] text-slack-text px-3 py-2.5 resize-none outline-none placeholder:text-slack-text-dim leading-snug"
        />
        {/* Toolbar */}
        <div className="flex items-center justify-between px-2 pb-1.5">
          <div className="flex items-center gap-0.5 text-slack-text-dim">
            {/* Bold */}
            <button
              onClick={() => wrapSelection('*', '*')}
              className="w-7 h-7 flex items-center justify-center hover:bg-slack-hover rounded transition-colors text-sm"
              title="Bold (wraps in *asterisks*)"
            >
              <strong>B</strong>
            </button>
            {/* Italic */}
            <button
              onClick={() => wrapSelection('_', '_')}
              className="w-7 h-7 flex items-center justify-center hover:bg-slack-hover rounded transition-colors text-sm"
              title="Italic (wraps in _underscores_)"
            >
              <em>I</em>
            </button>
            {/* Strikethrough */}
            <button
              onClick={() => wrapSelection('~', '~')}
              className="w-7 h-7 flex items-center justify-center hover:bg-slack-hover rounded transition-colors text-sm"
              title="Strikethrough (wraps in ~tildes~)"
            >
              <s>S</s>
            </button>
            {/* Code */}
            <button
              onClick={() => wrapSelection('`', '`')}
              className="w-7 h-7 flex items-center justify-center hover:bg-slack-hover rounded transition-colors font-mono text-xs"
              title="Code (wraps in `backticks`)"
            >
              {'</>'}
            </button>

            <div className="w-px h-4 bg-slack-border mx-1" />

            {/* Emoji picker */}
            <div className="relative">
              <button
                onClick={() => setShowEmoji(!showEmoji)}
                className="w-7 h-7 flex items-center justify-center hover:bg-slack-hover rounded transition-colors text-sm"
                title="Emoji"
              >
                😊
              </button>
              {showEmoji && (
                <EmojiPicker
                  onSelect={insertEmoji}
                  onClose={() => setShowEmoji(false)}
                />
              )}
            </div>

            <div className="w-px h-4 bg-slack-border mx-1" />

            {/* Check tone */}
            {enabled && apiAvailable && (
              <button
                onClick={handleCheckTone}
                disabled={draft.trim().length < MIN_CHARS || loading}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  draft.trim().length >= MIN_CHARS && !loading
                    ? 'text-violet-400 hover:bg-violet-500/10'
                    : 'text-slack-text-dim cursor-not-allowed opacity-50'
                }`}
              >
                {loading ? 'Checking...' : 'Check tone'}
              </button>
            )}

            {/* Undo button with countdown */}
            {undoCountdown > 0 && (
              <>
                <div className="w-px h-4 bg-slack-border mx-1" />
                <button
                  onClick={handleUndo}
                  className="px-2 py-1 rounded text-xs font-medium text-amber-400 hover:bg-amber-500/10 transition-colors flex items-center gap-1"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                  </svg>
                  Undo ({undoCountdown}s)
                </button>
              </>
            )}
          </div>

          {/* Send */}
          <button
            onClick={handleSend}
            disabled={!draft.trim()}
            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
              draft.trim()
                ? 'bg-green-700 text-white hover:bg-green-600'
                : 'bg-slack-border text-slack-text-dim'
            }`}
            title="Send message"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
