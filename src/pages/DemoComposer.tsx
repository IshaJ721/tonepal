import { useState, useCallback, useMemo } from 'react';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import Composer from '../components/Composer';
import MetricsPanel from '../components/MetricsPanel';
import { messages as seedMessages, type Message } from '../data/messages';
import type { Metrics } from '../engine/types';

interface DemoComposerProps {
  enabled: boolean;
  privacyMode: boolean;
  metrics: Metrics;
  onSuggestionOffered: () => void;
  onSuggestionAccepted: (originalLength: number, acceptedLength: number) => void;
}

let nextId = 100;

function currentTime(): string {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

export default function DemoComposer({
  enabled,
  privacyMode,
  metrics,
  onSuggestionOffered,
  onSuggestionAccepted,
}: DemoComposerProps) {
  const [activeChannel, setActiveChannel] = useState('general');
  const [userMessages, setUserMessages] = useState<Message[]>([]);

  const handleSend = useCallback((text: string) => {
    const msg: Message = {
      id: String(nextId++),
      channelId: activeChannel,
      author: 'You',
      avatar: 'IJ',
      text,
      time: currentTime(),
    };
    setUserMessages((prev) => [...prev, msg]);
  }, [activeChannel]);

  const handleAccepted = useCallback(
    (originalLength: number, acceptedLength: number) => {
      onSuggestionAccepted(originalLength, acceptedLength);
    },
    [onSuggestionAccepted]
  );

  // Merge seed messages + user messages for the active channel
  const channelMessages = useMemo(() => {
    const seed = seedMessages.filter((m) => m.channelId === activeChannel);
    const user = userMessages.filter((m) => m.channelId === activeChannel);
    return [...seed, ...user];
  }, [activeChannel, userMessages]);

  return (
    <div className="flex flex-1 overflow-hidden">
      <Sidebar activeChannel={activeChannel} onSelectChannel={setActiveChannel} />

      <div className="flex flex-col flex-1 min-w-0">
        {/* Privacy banner */}
        {privacyMode && (
          <div className="bg-emerald-900/50 border-b border-emerald-700 px-4 py-1.5 text-xs text-emerald-300 flex items-center gap-2">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m0 0a2 2 0 100-4 2 2 0 000 4zm6-6V7a6 6 0 10-12 0v4" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 11h14a1 1 0 011 1v8a1 1 0 01-1 1H5a1 1 0 01-1-1v-8a1 1 0 011-1z" />
            </svg>
            Draft-only. Nothing stored.
          </div>
        )}

        {/* Helper status */}
        {!enabled && (
          <div className="bg-slate-800/50 border-b border-slate-700 px-4 py-1.5 text-xs text-slate-400 flex items-center gap-2">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
            Professional Helper is off. Suggestions are paused.
          </div>
        )}

        <ChatArea channelId={activeChannel} messages={channelMessages} />

        <Composer
          enabled={enabled}
          onSend={handleSend}
          onSuggestionOffered={onSuggestionOffered}
          onSuggestionAccepted={handleAccepted}
        />
      </div>

      <MetricsPanel metrics={metrics} />
    </div>
  );
}
