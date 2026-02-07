export type RiskLevel = 'low' | 'medium' | 'high';

export interface AISuggestionResult {
  kind: 'none' | 'suggestions';
  rewrites: string[];
  risk: RiskLevel;
}

export interface Settings {
  enabled: boolean;
  privacyMode: boolean;
}

export interface Metrics {
  offered: number;
  accepted: number;
  toggledOff: number;
}

export interface HistoryEntry {
  at: number;
  originalLength: number;
  acceptedLength: number;
}
