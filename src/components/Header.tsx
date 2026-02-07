import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  enabled: boolean;
  privacyMode: boolean;
  onToggleEnabled: () => void;
  onTogglePrivacy: () => void;
}

export default function Header({ enabled, privacyMode, onToggleEnabled, onTogglePrivacy }: HeaderProps) {
  const location = useLocation();

  return (
    <header className="h-10 bg-slack-topbar flex items-center justify-between px-4 shadow-sm">
      {/* Left: logo + nav */}
      <nav className="flex items-center gap-3">
        <Link to="/" className="text-sm font-bold text-white/90 hover:text-white tracking-tight">
          TonePal
        </Link>
        <div className="h-3.5 w-px bg-white/20" />
        <div className="flex items-center gap-0.5">
          <NavLink to="/" current={location.pathname} label="Composer" />
          <NavLink to="/rules" current={location.pathname} label="How it works" />
          <NavLink to="/settings" current={location.pathname} label="Settings" />
        </div>
      </nav>

      {/* Center: fake search (Slack-like) */}
      <div className="hidden md:flex items-center bg-white/10 rounded px-3 py-1 text-xs text-white/50 w-64 justify-center">
        Search demo-workspace
      </div>

      {/* Right: toggles */}
      <div className="flex items-center gap-3">
        <Toggle
          label="Helper"
          checked={enabled}
          onChange={onToggleEnabled}
          dotColor={enabled ? 'bg-green-400' : 'bg-slack-text-dim'}
        />
        <div className="h-3.5 w-px bg-white/20" />
        <Toggle
          label="Privacy"
          checked={privacyMode}
          onChange={onTogglePrivacy}
          dotColor={privacyMode ? 'bg-emerald-400' : 'bg-slack-text-dim'}
        />
      </div>
    </header>
  );
}

function NavLink({ to, current, label }: { to: string; current: string; label: string }) {
  const active = current === to;
  return (
    <Link
      to={to}
      className={`px-2 py-0.5 text-xs rounded transition-colors ${
        active
          ? 'bg-white/20 text-white'
          : 'text-white/60 hover:text-white/90 hover:bg-white/10'
      }`}
    >
      {label}
    </Link>
  );
}

function Toggle({
  label,
  checked,
  onChange,
  dotColor,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  dotColor: string;
}) {
  return (
    <button
      onClick={onChange}
      className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white/90 transition-colors"
    >
      <span className={`w-2 h-2 rounded-full ${dotColor} transition-colors`} />
      <span>{label}: {checked ? 'On' : 'Off'}</span>
    </button>
  );
}
