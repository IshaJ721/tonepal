import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  enabled: boolean;
  privacyMode: boolean;
  onToggleEnabled: () => void;
  onTogglePrivacy: () => void;
}

export default function Header({ enabled, onToggleEnabled }: HeaderProps) {
  const location = useLocation();

  return (
    <header className="h-12 bg-gray-900 border-b border-gray-700 flex items-center justify-between px-4">
      <div className="flex items-center gap-6">
        <h1 className="text-white font-bold text-lg">TonePal</h1>
        <nav className="flex items-center gap-4">
          <Link
            to="/"
            className={`text-sm ${location.pathname === '/' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Demo
          </Link>
          <Link
            to="/rules"
            className={`text-sm ${location.pathname === '/rules' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Rules
          </Link>
          <Link
            to="/settings"
            className={`text-sm ${location.pathname === '/settings' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Settings
          </Link>
        </nav>
      </div>

      <button
        onClick={onToggleEnabled}
        className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
          enabled
            ? 'bg-green-600 text-white hover:bg-green-500'
            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
        }`}
      >
        Tone Helper: {enabled ? 'ON' : 'OFF'}
      </button>
    </header>
  );
}
