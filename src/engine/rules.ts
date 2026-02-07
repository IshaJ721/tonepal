// Simple regex-based rules for tone checking

interface Rule {
  pattern: RegExp;
  suggestion: string;
  reason: string;
}

const RULES: Rule[] = [
  {
    pattern: /\b(lol|lmao|rofl)\b/gi,
    suggestion: 'Consider removing casual internet slang',
    reason: 'Informal language',
  },
  {
    pattern: /\b(gonna|wanna|gotta)\b/gi,
    suggestion: 'Use "going to", "want to", or "got to"',
    reason: 'Informal contractions',
  },
  {
    pattern: /!{2,}/g,
    suggestion: 'Use a single exclamation mark',
    reason: 'Excessive punctuation',
  },
  {
    pattern: /\?\?+/g,
    suggestion: 'Use a single question mark',
    reason: 'Excessive punctuation',
  },
  {
    pattern: /\b(stupid|dumb|idiotic)\b/gi,
    suggestion: 'Consider more neutral phrasing',
    reason: 'Potentially unprofessional',
  },
  {
    pattern: /\b(asap|fyi|btw)\b/gi,
    suggestion: 'Spell out abbreviations for clarity',
    reason: 'Informal abbreviations',
  },
];

export interface CheckResult {
  hasSuggestions: boolean;
  suggestions: string[];
}

export function checkTone(text: string): CheckResult {
  const suggestions: string[] = [];

  for (const rule of RULES) {
    if (rule.pattern.test(text)) {
      suggestions.push(`${rule.reason}: ${rule.suggestion}`);
    }
  }

  return {
    hasSuggestions: suggestions.length > 0,
    suggestions,
  };
}
