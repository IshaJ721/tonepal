export default function RulesPage() {
  return (
    <div className="flex-1 overflow-y-auto p-8 bg-gray-800">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Tone Rules</h1>

        <p className="text-gray-300 mb-6">
          TonePal checks your messages against these patterns and suggests improvements:
        </p>

        <div className="space-y-4">
          <RuleCard
            title="Internet Slang"
            pattern="lol, lmao, rofl"
            suggestion="Consider removing casual internet slang"
          />
          <RuleCard
            title="Informal Contractions"
            pattern="gonna, wanna, gotta"
            suggestion='Use "going to", "want to", or "got to"'
          />
          <RuleCard
            title="Excessive Punctuation"
            pattern="!!, ???"
            suggestion="Use single punctuation marks"
          />
          <RuleCard
            title="Unprofessional Language"
            pattern="stupid, dumb, idiotic"
            suggestion="Consider more neutral phrasing"
          />
          <RuleCard
            title="Informal Abbreviations"
            pattern="asap, fyi, btw"
            suggestion="Spell out abbreviations for clarity"
          />
        </div>
      </div>
    </div>
  );
}

function RuleCard({ title, pattern, suggestion }: { title: string; pattern: string; suggestion: string }) {
  return (
    <div className="bg-gray-700 rounded-lg p-4 border border-gray-600">
      <h3 className="font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400 mb-1">
        <span className="text-gray-500">Matches:</span>{' '}
        <code className="bg-gray-800 px-1 rounded text-amber-400">{pattern}</code>
      </p>
      <p className="text-sm text-gray-300">{suggestion}</p>
    </div>
  );
}
