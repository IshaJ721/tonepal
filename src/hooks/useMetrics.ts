import { useState, useCallback } from 'react';
import type { Metrics, HistoryEntry } from '../engine/types';

const METRICS_KEY = 'tonepal-metrics';
const HISTORY_KEY = 'tonepal-history';

function loadMetrics(): Metrics {
  try {
    const raw = localStorage.getItem(METRICS_KEY);
    if (raw) return JSON.parse(raw) as Metrics;
  } catch { /* ignore */ }
  return { offered: 0, accepted: 0, toggledOff: 0 };
}

function saveMetrics(metrics: Metrics): void {
  localStorage.setItem(METRICS_KEY, JSON.stringify(metrics));
}

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw) return JSON.parse(raw) as HistoryEntry[];
  } catch { /* ignore */ }
  return [];
}

function saveHistory(history: HistoryEntry[]): void {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function useMetrics() {
  const [metrics, setMetricsState] = useState<Metrics>(loadMetrics);
  const [history, setHistoryState] = useState<HistoryEntry[]>(loadHistory);

  const incrementOffered = useCallback(() => {
    setMetricsState((prev) => {
      const next = { ...prev, offered: prev.offered + 1 };
      saveMetrics(next);
      return next;
    });
  }, []);

  const incrementAccepted = useCallback((originalLength: number, acceptedLength: number, privacyMode: boolean) => {
    setMetricsState((prev) => {
      const next = { ...prev, accepted: prev.accepted + 1 };
      saveMetrics(next);
      return next;
    });
    if (!privacyMode) {
      setHistoryState((prev) => {
        const entry: HistoryEntry = { at: Date.now(), originalLength, acceptedLength };
        const next = [entry, ...prev].slice(0, 10);
        saveHistory(next);
        return next;
      });
    }
  }, []);

  const incrementToggledOff = useCallback(() => {
    setMetricsState((prev) => {
      const next = { ...prev, toggledOff: prev.toggledOff + 1 };
      saveMetrics(next);
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    const fresh: Metrics = { offered: 0, accepted: 0, toggledOff: 0 };
    saveMetrics(fresh);
    setMetricsState(fresh);
    localStorage.removeItem(HISTORY_KEY);
    setHistoryState([]);
  }, []);

  return { metrics, history, incrementOffered, incrementAccepted, incrementToggledOff, resetAll };
}
