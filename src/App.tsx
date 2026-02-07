import { useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import DemoComposer from './pages/DemoComposer';
import RulesPage from './pages/Rules';
import SettingsPage from './pages/Settings';
import { useSettings } from './hooks/useSettings';
import { useMetrics } from './hooks/useMetrics';

export default function App() {
  const { settings, toggleEnabled, togglePrivacy } = useSettings();
  const { metrics, history, incrementOffered, incrementAccepted, incrementToggledOff, resetAll } =
    useMetrics();

  const handleToggleEnabled = useCallback(() => {
    if (settings.enabled) {
      incrementToggledOff();
    }
    toggleEnabled();
  }, [settings.enabled, toggleEnabled, incrementToggledOff]);

  const handleSuggestionAccepted = useCallback(
    (originalLength: number, acceptedLength: number) => {
      incrementAccepted(originalLength, acceptedLength, settings.privacyMode);
    },
    [incrementAccepted, settings.privacyMode]
  );

  return (
    <BrowserRouter>
      <div className="h-full flex flex-col">
        <Header
          enabled={settings.enabled}
          privacyMode={settings.privacyMode}
          onToggleEnabled={handleToggleEnabled}
          onTogglePrivacy={togglePrivacy}
        />

        <Routes>
          <Route
            path="/"
            element={
              <DemoComposer
                enabled={settings.enabled}
                privacyMode={settings.privacyMode}
                metrics={metrics}
                onSuggestionOffered={incrementOffered}
                onSuggestionAccepted={handleSuggestionAccepted}
              />
            }
          />
          <Route path="/rules" element={<RulesPage />} />
          <Route
            path="/settings"
            element={
              <SettingsPage
                enabled={settings.enabled}
                privacyMode={settings.privacyMode}
                onToggleEnabled={handleToggleEnabled}
                onTogglePrivacy={togglePrivacy}
                metrics={metrics}
                history={history}
                onReset={resetAll}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
