import { useState } from "react";
import { analyzeEmotionHF } from "../utils/hfEmotionAnalyzer";



export default function JournalInput({ onResult }) {
  const [text, setText] = useState("");

 const handleSubmit = async () => {
  console.log("BUTTON CLICKED"); // 🔥 ADD THIS

  if (!text.trim()) return;

  console.log("TEXT:", text); // 🔥 ADD THIS

  const emotion = await analyzeEmotionHF(text);

  console.log("EMOTION:", emotion); // 🔥 ADD THIS

  onResult({
    text,
    emotion,
    date: new Date().toLocaleDateString(),
  });

  setText("");
};



  return (
    <div className="p-4 bg-lavender-100 rounded-xl">
      <textarea
  className="w-full p-3 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
  rows="3"
  placeholder="How are you feeling today?"
  value={text}
  onChange={(e) => setText(e.target.value)}
/>

<button
  onClick={handleSubmit}
  className="w-full mt-3 bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-xl transition"
>
  Analyze Mood
</button>

    </div>
  );
}
