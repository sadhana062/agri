export const createWeatherRiskMemory = (summary: string, data: unknown) => ({
  agentId: "weather-risk",
  summary,
  data,
});
