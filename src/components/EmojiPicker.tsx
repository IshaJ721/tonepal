const EMOJIS = [
  '👍', '👎', '😊', '😂', '🎉', '🔥', '❤️', '👀',
  '✅', '❌', '🚀', '💯', '🙏', '👋', '🤔', '😅',
  '⭐', '💡', '🎯', '📌', '🙌', '💪', '✨', '🫡',
];

interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

export default function EmojiPicker({ onSelect, onClose }: EmojiPickerProps) {
  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40" onClick={onClose} />
      {/* Picker */}
      <div className="absolute bottom-full left-0 mb-2 z-50 animate-fade-in">
        <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-2 w-[220px]">
          <div className="grid grid-cols-8 gap-0.5">
            {EMOJIS.map((emoji) => (
              <button
                key={emoji}
                onClick={() => { onSelect(emoji); onClose(); }}
                className="w-6 h-6 flex items-center justify-center text-base hover:bg-gray-100 rounded transition-colors"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
