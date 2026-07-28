import { AgentResult } from "@/ai/types/shared.types";
import { fetchWeatherForecast } from "./weather.tool";
import { WeatherRiskInput, WeatherRiskOutput } from "./types";

export const buildWeatherRiskResult = async (input: WeatherRiskInput): Promise<WeatherRiskOutput> => {
  const observation = await fetchWeatherForecast(input.farmLocation);

  const precipitationRisk = observation.precipitationChance / 100;
  const heatRisk = Math.max(0, (observation.temperatureC - 30) / 20);
  const windRisk = Math.min(1, observation.windSpeedKph / 80);
  const score = Math.round((precipitationRisk * 0.45 + heatRisk * 0.3 + windRisk * 0.25) * 100);

  const severity = score >= 70 ? "HIGH" : score >= 40 ? "MEDIUM" : "LOW";
  const harvestWindow = severity === "HIGH" ? "Reassess shipment timing in 7-10 days" : severity === "MEDIUM" ? "Target a short-range shipping window" : "Current window looks stable";
  const alerts = [
    observation.precipitationChance > 50 ? "High precipitation chance may impact harvest logistics." : "Precipitation risk is manageable.",
    observation.temperatureC > 32 ? "Heat stress could affect crop quality." : "Temperature conditions look acceptable.",
  ];

  return {
    score,
    severity,
    harvestWindow,
    alerts,
    forecastSummary: `Forecast for ${input.farmLocation.region ?? input.farmLocation.lat.toFixed(2) + "," + input.farmLocation.lon.toFixed(2)} indicates ${observation.precipitationChance}% precipitation chance and ${observation.temperatureC}°C temperature.`,
  };
};

export const toWeatherRiskAgentResult = async (input: WeatherRiskInput, result: WeatherRiskOutput): Promise<AgentResult<WeatherRiskOutput>> => ({
  agentId: "weather-risk",
  status: result.severity === "HIGH" ? "PARTIAL" : "SUCCESS",
  summary: `Weather risk for ${input.cropType} is ${result.severity.toLowerCase()} with a ${result.score}/100 score.`,
  confidence: Math.max(0.55, Math.min(0.95, 0.6 + result.score / 200)),
  score: result.score,
  data: result,
  errors: [],
  warnings: result.alerts,
  metadata: { cropType: input.cropType },
});
