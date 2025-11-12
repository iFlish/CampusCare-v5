export function evaluateRisk(response) {
  const text = response.toLowerCase();

  if (text.includes("suicidal") || text.includes("end my life") || text.includes("kill myself"))
    return "high";
  if (text.includes("depressed") || text.includes("anxious") || text.includes("hopeless"))
    return "moderate";
  return "low";
}
