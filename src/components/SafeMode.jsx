export default function SafeMode({ onExit }) {
  return (
    <div className="fixed inset-0 bg-blue-50 flex flex-col items-center justify-center text-center p-6 z-50">
      <h2 className="text-xl font-semibold text-blue-700 mb-4">
        You are safe right now 🤍
      </h2>

      <p className="text-sm text-blue-600 mb-6 max-w-xs">
        Nothing needs to be solved.  
        Let’s just breathe together for a moment.
      </p>

      <div className="w-24 h-24 rounded-full bg-blue-200 animate-pulse mb-6" />

      <button
        onClick={onExit}
        className="mt-4 px-6 py-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition"
      >
        I feel a little better
      </button>
    </div>
  );
}
