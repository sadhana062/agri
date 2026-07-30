import { AgentResult } from "@/ai/types/shared.types";
import { YieldForecastingInput, YieldForecastingOutput } from "./types";
import { callGemini } from "@/ai/lib/gemini";
import { buildYieldForecastingPrompt } from "./prompt";

export const buildYieldForecastingResult = async (
  input: YieldForecastingInput
): Promise<YieldForecastingOutput> => {
  // Populate fallback / sample mock data if missing
  const historicalYields = input.historicalYields ?? [
    { year: 2023, yield: (input.quantity || 1000) * 1.05, rainfallMm: 820, temperatureC: 23 },
    { year: 2024, yield: (input.quantity || 1000) * 0.98, rainfallMm: 780, temperatureC: 24 },
    { year: 2025, yield: (input.quantity || 1000) * 1.02, rainfallMm: 850, temperatureC: 22.5 },
  ];

  const soilData = input.soilData ?? {
    ph: 6.4,
    nitrogen: 45,
    phosphorus: 32,
    potassium: 120,
  };

  const weatherData = input.weatherData ?? {
    averageTemp: 23.5,
    averageRainfall: 810,
  };

  // Rule-based logic for fallback
  const targetQty = input.quantity || 1000;
  // Let's add slight deviation based on crop condition
  let factor = 1.0;
  const factorsList: string[] = ["Soil pH of 6.4 is in optimal range for crop absorption."];
  
  if (weatherData.averageRainfall < 700) {
    factor -= 0.15;
    factorsList.push("Below average rainfall (drought indicator) could reduce yield.");
  } else {
    factorsList.push("Adequate precipitation supports strong vegetative growth.");
  }

  if (soilData.ph < 5.5 || soilData.ph > 7.5) {
    factor -= 0.08;
    factorsList.push("Sub-optimal soil pH may limit nutrient uptake.");
  }

  const predictedYield = Math.round(targetQty * factor);
  const shortfallPercent = (targetQty - predictedYield) / targetQty;
  const shortfallRiskFlag = shortfallPercent > 0.1;
  const shortfallRiskSeverity = shortfallPercent > 0.25 ? "HIGH" : shortfallPercent > 0.1 ? "MEDIUM" : "LOW";

  // Harvest date - roughly 60 days from now
  const dateObj = new Date();
  dateObj.setDate(dateObj.getDate() + 60);
  const estimatedHarvestReadyDate = dateObj.toISOString().split("T")[0];

  const fallback: YieldForecastingOutput = {
    predictedYield,
    estimatedHarvestReadyDate,
    shortfallRiskFlag,
    shortfallRiskSeverity,
    factors: factorsList,
    summary: `Forecasted yield for ${input.cropType} is ${predictedYield.toLocaleString()} kg (Target: ${targetQty.toLocaleString()} kg). Harvest is estimated on ${estimatedHarvestReadyDate}. Shortfall risk is ${shortfallRiskSeverity.toLowerCase()}.`,
  };

  const promptInput = {
    ...input,
    historicalYields,
    soilData,
    weatherData,
  };

  const prompt = buildYieldForecastingPrompt(promptInput as unknown as Record<string, unknown>);

  return callGemini<YieldForecastingOutput>(prompt, fallback, {
    responseMimeType: "application/json",
  });
};

export const toYieldForecastingAgentResult = async (
  input: YieldForecastingInput,
  result: YieldForecastingOutput
): Promise<AgentResult<YieldForecastingOutput>> => {
  const status = result.shortfallRiskSeverity === "HIGH" ? "FAILED" : result.shortfallRiskSeverity === "MEDIUM" ? "PARTIAL" : "SUCCESS";
  
  return {
    agentId: "yield_forecasting",
    status,
    summary: result.summary,
    confidence: 0.88,
    score: result.shortfallRiskFlag ? Math.max(0, 100 - Math.round((input.quantity ? (input.quantity - result.predictedYield) / input.quantity : 0) * 200)) : 100,
    data: result,
    errors: result.shortfallRiskSeverity === "HIGH" ? ["High risk of harvest yield shortfall flagged."] : [],
    warnings: result.shortfallRiskSeverity === "MEDIUM" ? ["Moderate risk of harvest yield shortfall. Commitments might need adjustment."] : [],
    metadata: {
      cropType: input.cropType,
      predictedYield: result.predictedYield,
      estimatedHarvestReadyDate: result.estimatedHarvestReadyDate,
    },
  };
};
