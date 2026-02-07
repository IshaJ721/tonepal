import { useEffect, useRef } from 'react';
import type { Message } from '../data/messages';
import { channels } from '../data/channels';

interface ChatAreaProps {
  channelId: string;
  messages: Message[];
}

export default function ChatArea({ channelId, messages }: ChatAreaProps) {
  const channel = channels.find((c) => c.id === channelId);
  const displayName = channel
    ? channel.type === 'channel'
      ? `# ${channel.name}`
      : channel.name
    : '';

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  return (
    <div className="flex-1 flex flex-col bg-gray-800">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-700">
        <h2 className="text-lg font-bold text-white">{displayName}</h2>
        <p className="text-xs text-gray-400">
          {messages.length} messages
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-gray-500 text-sm text-center py-8">
            No messages yet. Start typing below!
          </p>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className="flex gap-3">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {msg.avatar}
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-semibold text-white text-sm">{msg.author}</span>
                <span className="text-xs text-gray-500">{msg.time}</span>
              </div>
              <p className="text-gray-200 text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
