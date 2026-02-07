import { useState, useCallback, useMemo } from 'react';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import Composer from '../components/Composer';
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

  const channelMessages = useMemo(() => {
    const seed = seedMessages.filter((m) => m.channelId === activeChannel);
    const user = userMessages.filter((m) => m.channelId === activeChannel);
    return [...seed, ...user];
  }, [activeChannel, userMessages]);

  return (
    <div className="flex flex-1 overflow-hidden">
      <Sidebar activeChannel={activeChannel} onSelectChannel={setActiveChannel} />

      <div className="flex flex-col flex-1 min-w-0">
        {!enabled && (
          <div className="bg-gray-700 px-4 py-2 text-sm text-gray-300">
            Tone helper is disabled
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

      {/* Simple metrics sidebar */}
      <aside className="w-48 bg-gray-900 border-l border-gray-700 p-4">
        <h3 className="text-xs font-semibold text-gray-400 uppercase mb-3">Stats</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-gray-300">
            <span>Offered</span>
            <span className="text-white font-medium">{metrics.offered}</span>
          </div>
          <div className="flex justify-between text-gray-300">
            <span>Accepted</span>
            <span className="text-white font-medium">{metrics.accepted}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
