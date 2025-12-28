import { emotionConfig } from "../utils/emotionConfig";

export default function MoodResult({ emotion }) {
  const config = emotionConfig[emotion] || emotionConfig.neutral;

  return (
    <div className={`mt-4 p-4 rounded-xl ${config.bg}`}>
      <p className={`text-2xl font-semibold ${config.color}`}>
        {config.emoji} {emotion.charAt(0).toUpperCase() + emotion.slice(1)}
      </p>
      <p className="text-sm text-gray-700 mt-1">
        {config.message}
      </p>
    </div>
  );
}
