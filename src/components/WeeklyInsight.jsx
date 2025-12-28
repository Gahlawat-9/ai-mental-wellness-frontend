export default function WeeklyInsight({ history }) {
  if (!history || history.length < 2) return null;

  const emotionCount = {};

  history.forEach((entry) => {
    emotionCount[entry.emotion] =
      (emotionCount[entry.emotion] || 0) + 1;
  });

  const dominantEmotion = Object.keys(emotionCount).reduce((a, b) =>
    emotionCount[a] > emotionCount[b] ? a : b
  );

  const insights = {
    anxiety:
      "This week shows moments of anxiety. It may help to slow down and be gentle with yourself 🌿",
    sadness:
      "You’ve experienced some sadness this week. Your feelings are valid, and rest is important 💙",
    joy:
      "There were moments of joy this week. Try to notice and cherish what brought them 🌸",
    fear:
      "Fear appeared this week. Remember that you are safe in the present moment 🤍",
    neutral:
      "This week felt balanced. Even calm days are meaningful 🌱",
  };

  return (
    <div className="mt-6 p-4 rounded-xl bg-indigo-50 text-indigo-800">
      <h3 className="text-sm font-semibold mb-1">
        Weekly Insight
      </h3>
      <p className="text-sm">
        {insights[dominantEmotion] || insights.neutral}
      </p>
    </div>
  );
}
