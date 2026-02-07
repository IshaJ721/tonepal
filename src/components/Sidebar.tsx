import { channels } from '../data/channels';

interface SidebarProps {
  activeChannel: string;
  onSelectChannel: (id: string) => void;
}

export default function Sidebar({ activeChannel, onSelectChannel }: SidebarProps) {
  const channelList = channels.filter((c) => c.type === 'channel');
  const dmList = channels.filter((c) => c.type === 'dm');

  return (
    <aside className="w-56 bg-gray-900 border-r border-gray-700 flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-700">
        <h2 className="text-white font-bold text-lg">TonePal Demo</h2>
      </div>

      {/* Channels */}
      <div className="flex-1 overflow-y-auto py-3">
        <div className="px-4 py-1 text-xs font-medium text-gray-400 uppercase">
          Channels
        </div>
        {channelList.map((ch) => (
          <button
            key={ch.id}
            onClick={() => onSelectChannel(ch.id)}
            className={`w-full text-left px-4 py-1.5 text-sm ${
              activeChannel === ch.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            # {ch.name}
          </button>
        ))}

        <div className="h-px bg-gray-700 mx-4 my-3" />

        <div className="px-4 py-1 text-xs font-medium text-gray-400 uppercase">
          Direct Messages
        </div>
        {dmList.map((ch) => (
          <button
            key={ch.id}
            onClick={() => onSelectChannel(ch.id)}
            className={`w-full text-left px-4 py-1.5 text-sm ${
              activeChannel === ch.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            {ch.name}
          </button>
        ))}
      </div>
    </aside>
  );
}
