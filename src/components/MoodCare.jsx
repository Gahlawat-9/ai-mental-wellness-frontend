import { copingSuggestions } from "../utils/copingSuggestions";

export default function MoodCare({ emotion }) {
  const careMap = {
    anxiety: {
      title: "For this anxious moment 🌿",
      tips: [
        "Place one hand on your chest and take 5 slow breaths.",
        "Unclench your jaw and relax your shoulders.",
        "Remind yourself: this feeling will pass.",
      ],
    },

    fear: {
      title: "You are safe right now 🤍",
      tips: [
        "Look around and name 3 things you can see.",
        "Ground yourself by touching something solid near you.",
        "Breathe in for 4, out for 6.",
      ],
    },

    sadness: {
      title: "Be gentle with yourself 💙",
      tips: [
        "You don’t need to fix anything today.",
        "Drink some water and rest your eyes.",
        "Let yourself feel without judgment.",
      ],
    },

    joy: {
      title: "Savor this feeling 🌸",
      tips: [
        "Notice where you feel happiness in your body.",
        "Smile softly — even for a moment.",
        "Gratitude grows when you acknowledge joy.",
      ],
    },

    neutral: {
      title: "A calm pause 🤍",
      tips: [
        "Check in with your breath.",
        "Stretch your neck or shoulders gently.",
        "Being neutral is okay too.",
      ],
    },
  };

  const care = careMap[emotion] || careMap.neutral;

  return (
    <div className="mt-4 p-4 rounded-xl bg-blue-50 text-blue-800">
      <h3 className="text-sm font-semibold mb-2">{care.title}</h3>
      <ul className="text-sm list-disc list-inside space-y-1">
        {care.tips.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}
