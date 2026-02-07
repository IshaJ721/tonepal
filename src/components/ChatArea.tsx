import { useEffect, useRef } from 'react';
import type { Message } from '../data/messages';
import { channels } from '../data/channels';

interface ChatAreaProps {
  channelId: string;
  messages: Message[];
}

const AVATAR_COLORS: Record<string, string> = {
  SC: 'bg-teal-700',
  AR: 'bg-indigo-700',
  JL: 'bg-amber-700',
  IJ: 'bg-rose-700',
};

export default function ChatArea({ channelId, messages }: ChatAreaProps) {
  const channel = channels.find((c) => c.id === channelId);
  const displayName = channel
    ? channel.type === 'channel'
      ? `# ${channel.name}`
      : channel.name
    : '';

  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Channel header bar */}
      <div className="sticky top-0 z-10 bg-slack-bg border-b border-slack-border px-5 py-2.5 flex items-center justify-between">
        <div>
          <h2 className="text-[15px] font-bold text-slack-white leading-tight">{displayName}</h2>
          <p className="text-[11px] text-slack-text-dim">
            {channel?.type === 'channel'
              ? `${messages.length} messages in this demo channel`
              : 'Direct message conversation'}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="px-5 py-4 space-y-1">
        {messages.length === 0 && (
          <p className="text-slack-text-dim text-sm italic py-8 text-center">
            No messages yet. Start typing below!
          </p>
        )}
        {messages.map((msg, i) => {
          const prevMsg = messages[i - 1];
          const sameAuthor = prevMsg?.author === msg.author;
          const color = AVATAR_COLORS[msg.avatar] ?? 'bg-slate-600';

          if (sameAuthor) {
            return (
              <div
                key={msg.id}
                className="flex gap-3 group pl-12 hover:bg-slack-hover/30 -mx-5 px-5 py-0.5 transition-colors"
              >
                <p className="text-[15px] text-slack-text leading-snug">{msg.text}</p>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex gap-3 group hover:bg-slack-hover/30 -mx-5 px-5 py-1.5 transition-colors ${
                i > 0 ? 'mt-3' : ''
              }`}
            >
              <div className={`flex-shrink-0 w-9 h-9 rounded-lg ${color} flex items-center justify-center text-[11px] font-bold text-white mt-0.5`}>
                {msg.avatar}
              </div>
              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-[15px] text-slack-white hover:underline cursor-pointer">{msg.author}</span>
                  <span className="text-[11px] text-slack-text-dim">{msg.time}</span>
                </div>
                <p className="text-[15px] text-slack-text leading-snug">{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
