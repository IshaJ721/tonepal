export default function RulesPage() {
  return (
    <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-slack-white mb-1">How It Works</h1>
      <p className="text-sm text-slack-text-dim mb-8">
        This version of TonePal uses AI judgment (Groq / Llama 3.1) instead of hardcoded rules.
        The model decides whether your message needs a professionalism adjustment and, if so,
        provides up to 3 tone-preserving alternatives.
      </p>

      {/* AI approach */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-slack-white mb-3 flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500" />
          AI-Driven Analysis
        </h2>
        <div className="bg-slack-sidebar rounded-lg border border-slack-border p-5 space-y-3 text-sm text-slack-text leading-relaxed">
          <p>
            Instead of matching against a fixed list of phrases, TonePal sends your draft to a
            language model that understands context, nuance, and tone.
          </p>
          <p>The model follows these principles:</p>
          <ul className="list-disc list-inside space-y-1.5 text-slack-text-dim ml-2">
            <li>Preserve the original tone and emotional intent</li>
            <li>Keep friendly messages friendly, happy messages upbeat</li>
            <li>Do not make messages sound robotic or overly formal</li>
            <li>Do not remove warmth, gratitude, or positivity</li>
            <li>Only flag genuine professionalism risks</li>
            <li>Avoid corporate jargon in replacements</li>
            <li>Grammar is only corrected if it affects professionalism</li>
          </ul>
        </div>
      </section>

      {/* What happens */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-slack-white mb-3 flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500" />
          What to Expect
        </h2>
        <div className="bg-slack-sidebar rounded-lg border border-slack-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slack-border">
                <th className="text-left px-4 py-2 text-xs text-slack-text-dim font-medium">You type</th>
                <th className="text-left px-4 py-2 text-xs text-slack-text-dim font-medium">AI likely does</th>
              </tr>
            </thead>
            <tbody className="text-slack-text">
              <Row input="lol idk if this makes sense" result="Suggests alternatives without slang" />
              <Row input="sorry if this is dumb but..." result="Suggests a more confident opening" />
              <Row input="this is super annoying!!" result="Suggests a professional reframe" />
              <Row input="heyyy can u check this" result="Suggests cleaner phrasing" />
              <Row input="Thanks for the quick turnaround!" result="NO_SUGGESTION (already professional)" />
              <Row input="Let me know your thoughts" result="NO_SUGGESTION (acceptable vagueness)" />
              <Row input="Sounds good, I'll take a look" result="NO_SUGGESTION (fine as is)" />
            </tbody>
          </table>
        </div>
      </section>

      {/* No suggestion */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-slack-white mb-3 flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500" />
          When No Suggestion Is Given
        </h2>
        <p className="text-xs text-slack-text-dim mb-3">
          The AI returns <code className="bg-slack-hover px-1.5 py-0.5 rounded text-slack-text">NO_SUGGESTION</code> when
          your message is already professional. Vague-but-acceptable phrases, friendly acknowledgments,
          and positive messages are left alone.
        </p>
      </section>

      {/* Technical */}
      <section>
        <h2 className="text-base font-semibold text-slack-white mb-3 flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-purple-500" />
          Technical Details
        </h2>
        <div className="bg-slack-sidebar rounded-lg border border-slack-border p-5 space-y-2 text-sm text-slack-text-dim">
          <Detail label="Model" value="Llama 3.1 8B Instant (via Groq)" />
          <Detail label="Trigger" value="Debounced, 800ms after typing stops (min 12 chars)" />
          <Detail label="Manual" value='"Check tone" button fires immediately' />
          <Detail label="Caching" value="Last draft &rarr; response cached in memory" />
          <Detail label="Privacy" value="Strict mode stores zero message content" />
        </div>
      </section>
    </div>
  );
}

function Row({ input, result }: { input: string; result: string }) {
  return (
    <tr className="border-b border-slack-border last:border-b-0">
      <td className="px-4 py-2.5 font-mono text-xs text-amber-400/80">{input}</td>
      <td className="px-4 py-2.5 text-slack-text-dim">{result}</td>
    </tr>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="text-slack-text font-medium w-20 flex-shrink-0">{label}</span>
      <span dangerouslySetInnerHTML={{ __html: value }} />
    </div>
  );
}
