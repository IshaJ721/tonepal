# TonePal — Professional Speak Helper

A local web app that helps you write more professional Slack messages without losing your original tone. Powered by AI (Groq / Llama 3.1) instead of hardcoded rules — the model decides what needs adjustment and suggests tone-preserving alternatives.

## What This MVP Proves

1. **AI judgment beats static rules** — the model understands context, nuance, and tone far better than regex.
2. **Tone-preserving rewrites** — if your message is friendly or excited, the suggestions stay that way.
3. **Minimal UI, maximum value** — one suggestion card with up to 3 clickable alternatives. No overwhelm.
4. **Privacy as a feature** — strict privacy mode stores zero message content locally.
5. **Acceptable phrasing is left alone** — the AI knows "Let me know your thoughts" is fine.

## How to Run

```bash
cd tonepal
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Groq API Setup (Free)

TonePal uses [Groq](https://console.groq.com) for fast AI inference. A free tier is available.

1. Sign up at **console.groq.com** and create an API key
2. Create a `.env` file in the project root:
   ```
   VITE_GROQ_API_KEY=gsk_your_key_here
   ```
3. Restart the dev server (`npm run dev`)

If no API key is set, the app still works as a Slack messaging simulator — you just won't get AI suggestions. A yellow warning will appear in the composer.

## Key Features

- **AI-powered suggestions** — Groq / Llama 3.1 8B analyzes your drafts and suggests up to 3 professional alternatives
- **Tone preservation** — friendly stays friendly, excited stays excited. No corporate robot rewrites.
- **Debounced analysis** — calls fire 800ms after you stop typing (min 12 chars)
- **"Check tone" button** — manual trigger for immediate analysis
- **Helper toggle** — turn AI analysis on/off from the header
- **Strict Privacy Mode** — when on, zero message content is stored; only anonymous counters are saved
- **Slack-like UI** — sidebar with channels and DMs, seed message history, realistic composer
- **Settings page** — toggles, session metrics, rewrite metadata history, API status, reset button

## Pages

| Route | Description |
|-------|-------------|
| `/` | Demo Composer — Slack-like interface with AI suggestions |
| `/rules` | How It Works — explains the AI approach, what to expect, technical details |
| `/settings` | Settings — API status, toggles, metrics, data management |

## Privacy

- **Drafts are sent to Groq API for analysis** but are not stored locally or by TonePal.
- **Settings and metrics** are stored in `localStorage`.
- **Strict Privacy Mode** prevents any message text from being stored. Only aggregate counts (offered/accepted) are saved.
- **History entries** (when privacy mode is off) store only character-length metadata — never the actual text.

## Data Storage

| Key | Contents |
|-----|----------|
| `tonepal-settings` | `{ enabled, privacyMode }` |
| `tonepal-metrics` | `{ offered, accepted, toggledOff }` |
| `tonepal-history` | Last 10 rewrites as `{ at, originalLength, acceptedLength }` (privacy mode off only) |

To reset: go to `/settings` and click **Reset All Demo Data**, or run `localStorage.clear()` in the console.

## Tech Stack

- Vite + React + TypeScript
- TailwindCSS v4
- React Router v6
- Groq API (Llama 3.1 8B Instant) — free tier
