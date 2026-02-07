import { channels } from '../data/channels';

interface SidebarProps {
  activeChannel: string;
  onSelectChannel: (id: string) => void;
}

const AVATAR_COLORS: Record<string, string> = {
  SC: 'bg-teal-700',
  AR: 'bg-indigo-700',
  JL: 'bg-amber-700',
  IJ: 'bg-rose-700',
};

export default function Sidebar({ activeChannel, onSelectChannel }: SidebarProps) {
  const channelList = channels.filter((c) => c.type === 'channel');
  const dmList = channels.filter((c) => c.type === 'dm');

  return (
    <aside className="w-60 flex-shrink-0 bg-slack-sidebar-dark flex flex-col">
      {/* Workspace header */}
      <div className="px-4 py-3 border-b border-white/10">
        <div className="flex items-center justify-between">
          <h2 className="text-white font-bold text-[15px] truncate">Demo Workspace</h2>
          <span className="text-white/40 text-lg leading-none">&#9662;</span>
        </div>
      </div>

      {/* Nav items */}
      <div className="flex-1 overflow-y-auto pt-3">
        {/* Threads / DMs shortcut (decorative) */}
        <SidebarItem icon="&#128172;" label="Threads" />
        <SidebarItem icon="&#9993;" label="All DMs" />
        <div className="h-px bg-white/10 mx-4 my-2" />

        {/* Channels */}
        <SectionLabel label="Channels" />
        {channelList.map((ch) => (
          <button
            key={ch.id}
            onClick={() => onSelectChannel(ch.id)}
            className={`w-full text-left px-4 py-[5px] text-[13px] flex items-center gap-2 transition-colors ${
              activeChannel === ch.id
                ? 'bg-slack-active text-white font-medium'
                : 'text-white/70 hover:bg-white/5'
            }`}
          >
            <span className="text-white/40 text-sm">#</span>
            {ch.name}
          </button>
        ))}

        <div className="h-px bg-white/10 mx-4 my-2" />

        {/* Direct Messages */}
        <SectionLabel label="Direct Messages" />
        {dmList.map((ch) => {
          const color = AVATAR_COLORS[ch.avatar ?? ''] ?? 'bg-slate-600';
          return (
            <button
              key={ch.id}
              onClick={() => onSelectChannel(ch.id)}
              className={`w-full text-left px-4 py-[5px] text-[13px] flex items-center gap-2 transition-colors ${
                activeChannel === ch.id
                  ? 'bg-slack-active text-white font-medium'
                  : 'text-white/70 hover:bg-white/5'
              }`}
            >
              <span className="relative">
                <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-[9px] font-bold text-white ${color}`}>
                  {ch.avatar}
                </span>
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-slack-presence border-2 border-slack-sidebar-dark" />
              </span>
              {ch.name}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

function SidebarItem({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="px-4 py-[5px] text-[13px] text-white/50 flex items-center gap-2 cursor-default">
      <span className="text-sm" dangerouslySetInnerHTML={{ __html: icon }} />
      {label}
    </div>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="px-4 py-1 flex items-center justify-between">
      <span className="text-xs font-medium text-white/40 uppercase tracking-wide">{label}</span>
    </div>
  );
}
