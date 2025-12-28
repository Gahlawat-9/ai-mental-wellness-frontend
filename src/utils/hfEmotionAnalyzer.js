export async function analyzeEmotionHF(text) {
  const response = await fetch("https://ai-mental-wellness-backend.onrender.com/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  const data = await response.json();
  return data.emotion;
}
