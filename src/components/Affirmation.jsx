export default function Affirmation({ emotion }) {
  const affirmations = {
    joy: [
      "Let this happiness settle gently inside you 🌸",
      "You deserve moments like this. Hold them softly.",
    ],
    happy: [
      "Let this happiness settle gently inside you 🌸",
      "You deserve moments like this. Hold them softly.",
    ],

    anxiety: [
      "It’s okay to pause. Nothing is required from you right now 🌿",
      "Take one slow breath. You are safe in this moment.",
    ],
    fear: [
      "You are not alone. Breathe gently 🌿",
      "This feeling will soften. Stay with your breath.",
    ],

    sadness: [
      "Your feelings matter. You don’t need to rush healing 💙",
      "It’s okay to feel heavy sometimes. Be kind to yourself.",
    ],
    sad: [
      "Your feelings matter. You don’t need to rush healing 💙",
      "It’s okay to feel heavy sometimes. Be kind to yourself.",
    ],

    neutral: [
      "You are here. That is enough for now 🤍",
      "There is no right way to feel in this moment.",
    ],
  };

  const messages = affirmations[emotion] || affirmations.neutral;
  const message = messages[Math.floor(Math.random() * messages.length)];

  return (
    <div className="mt-6 p-4 rounded-xl bg-purple-50 text-center text-purple-700 transition-all">
      <p className="text-sm">{message}</p>
    </div>
  );
}
