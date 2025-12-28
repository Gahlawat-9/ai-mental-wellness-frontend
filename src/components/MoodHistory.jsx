const moodMap = {
  joy: { emoji: "😊", color: "bg-pink-100 text-pink-700" },
  happy: { emoji: "😊", color: "bg-pink-100 text-pink-700" },

  anxiety: { emoji: "😟", color: "bg-blue-100 text-blue-700" },
  fear: { emoji: "😨", color: "bg-blue-100 text-blue-700" },

  sadness: { emoji: "😔", color: "bg-indigo-100 text-indigo-700" },
  sad: { emoji: "😔", color: "bg-indigo-100 text-indigo-700" },

  neutral: { emoji: "😐", color: "bg-gray-100 text-gray-700" },
};

export default function MoodHistory({ history }) {
  if (!history || history.length === 0) return null;

  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold text-purple-700 mb-2">
        Mood Timeline
      </h3>

      <div className="space-y-2">
        {history.map((entry, index) => {
          const mood = moodMap[entry.emotion] || moodMap.neutral;

          return (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-xl ${mood.color}`}
            >
              <span className="text-lg">{mood.emoji}</span>
              <span className="text-xs opacity-80">
                {entry.date}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
