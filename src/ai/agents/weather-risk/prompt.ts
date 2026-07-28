export const buildWeatherRiskPrompt = (input: Record<string, unknown>) => ({
  role: "weather-risk",
  input,
  goal: "Assess weather-driven export risk based on the forecast for the selected farm location.",
});
