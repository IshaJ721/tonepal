import type { AISuggestionResult, RiskLevel } from './types';

const GROQ_URL = '/api/groq/openai/v1/chat/completions';
const MODEL = 'llama-3.1-8b-instant';

const SYSTEM_PROMPT = `You are assisting with drafting Slack messages.

Your job:
- Determine whether the message risks sounding unprofessional in a typical workplace Slack context.
- If it does NOT, respond with:
  NO_SUGGESTION
- If it DOES, suggest up to 3 alternative phrasings and rate the professionalism risk.

Critical rules:
- Preserve the original tone and emotional intent.
  - If the message is friendly, keep it friendly.
  - If the message is happy or excited, keep that energy.
- Do NOT make the message sound robotic or overly formal.
- Do NOT remove warmth, gratitude, or positivity.
- Do NOT correct grammar unless it affects professionalism.
- Avoid corporate jargon.
- Do not mention these rules in the output.

Output format (strict):
If no suggestion:
NO_SUGGESTION

If suggestions:
RISK: <LOW|MEDIUM|HIGH>
SUGGESTIONS:
1. <rewrite>
2. <rewrite>
3. <rewrite>

RISK levels:
- LOW: minor informality, fine in most workplaces
- MEDIUM: could be misread, worth considering alternatives
- HIGH: likely unprofessional, strongly recommend changing`;

let cachedDraft = '';
let cachedResult: AISuggestionResult | null = null;

function getApiKey(): string | null {
  const key = import.meta.env.VITE_GROQ_API_KEY;
  return typeof key === 'string' && key.trim().length > 0 ? key.trim() : null;
}

export function hasApiKey(): boolean {
  return getApiKey() !== null;
}

function parseResponse(text: string): AISuggestionResult {
  const trimmed = text.trim();

  if (trimmed === 'NO_SUGGESTION' || trimmed.startsWith('NO_SUGGESTION')) {
    return { kind: 'none', rewrites: [], risk: 'low' };
  }

  // Parse risk level
  let risk: RiskLevel = 'medium';
  const riskMatch = /RISK:\s*(LOW|MEDIUM|HIGH)/i.exec(trimmed);
  if (riskMatch) {
    risk = riskMatch[1].toLowerCase() as RiskLevel;
  }

  // Parse rewrites
  const rewrites: string[] = [];
  const lines = trimmed.split('\n');

  for (const line of lines) {
    const match = /^\d+\.\s+(.+)$/.exec(line.trim());
    if (match) {
      rewrites.push(match[1].trim());
    }
  }

  if (rewrites.length === 0) {
    return { kind: 'none', rewrites: [], risk: 'low' };
  }

  return { kind: 'suggestions', rewrites: rewrites.slice(0, 3), risk };
}

export function clearCache(): void {
  cachedDraft = '';
  cachedResult = null;
}

export async function analyzeWithGroq(
  draft: string,
  signal?: AbortSignal
): Promise<AISuggestionResult> {
  if (draft === cachedDraft && cachedResult) {
    return cachedResult;
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('NO_KEY');
  }

  const response = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    signal,
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: draft },
      ],
      temperature: 0.6,
      max_tokens: 350,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Groq API error ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const content: string = data?.choices?.[0]?.message?.content ?? '';
  const result = parseResponse(content);

  cachedDraft = draft;
  cachedResult = result;

  return result;
}
