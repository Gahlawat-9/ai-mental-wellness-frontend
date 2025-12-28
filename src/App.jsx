import { useState } from "react";
import JournalInput from "./components/JournalInput";
import MoodResult from "./components/MoodResult";
import MoodHistory from "./components/MoodHistory";
import MoodChart from "./components/MoodChart";
import MoodCare from "./components/MoodCare";
import WeeklyInsight from "./components/WeeklyInsight";
import Breathing from "./components/Breathing";
import Affirmation from "./components/Affirmation";
import SafeMode from "./components/SafeMode";

const emotionThemes = {
  joy: "bg-pink-50",
  happy: "bg-pink-50",

  anxiety: "bg-blue-50",
  fear: "bg-blue-50",

  sadness: "bg-indigo-50",
  sad: "bg-indigo-50",

  neutral: "bg-lavender-50",
};

export default function App() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [emotion, setEmotion] = useState("neutral");
  const [safeMode, setSafeMode] = useState(false);

  const handleResult = (data) => {
    setResult(data);
    setHistory([data, ...history]);
    setEmotion(data.emotion);

    if (data.emotion === "anxiety" || data.emotion === "fear") {
    setSafeMode(true);
  }
  };

  return (
  <div
  className={`min-h-screen flex items-center justify-center transition-all duration-700 ${
    emotionThemes[emotion] || emotionThemes.neutral
  }`}
>

    <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
      <h1 className="text-2xl font-bold text-center text-purple-700 mb-4">
        AI Mental Wellness Companion
      </h1>

      <JournalInput onResult={handleResult} />

      {result && <MoodResult emotion={result.emotion} />}
      {result && <MoodCare emotion={result.emotion} />}


      <MoodHistory history={history} />
      {history.length > 0 && <MoodChart history={history} />}
      {history.length > 1 && <WeeklyInsight history={history} />}
      <Breathing />
      <Affirmation emotion={emotion} />


      {safeMode && <SafeMode onExit={() => setSafeMode(false)} />}
    </div>
  </div>
);

}

