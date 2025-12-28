import { useEffect, useState } from "react";

export default function Breathing() {
  const [phase, setPhase] = useState("Inhale");

  useEffect(() => {
    const phases = ["Inhale", "Hold", "Exhale"];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % phases.length;
      setPhase(phases[index]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center mt-8">
      <div
        className={`w-24 h-24 rounded-full bg-purple-200 transition-all duration-[4000ms]
        ${phase === "Inhale" ? "scale-125" : "scale-100"}`}
      />
      <p className="mt-4 text-purple-700 font-medium">
        {phase}
      </p>
      <p className="text-xs text-gray-500">
        Follow your breath
      </p>
    </div>
  );
}
