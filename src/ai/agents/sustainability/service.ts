import { AgentResult } from "@/ai/types/shared.types";
import { SustainabilityInput, SustainabilityOutput } from "./types";

export const buildSustainabilityResult = (input: SustainabilityInput): SustainabilityOutput => {
  const { waterUsageLiters, fertilizerUseKg, energyUseKwh } = input.farmData;
  const waterScore = Math.max(0, Math.min(100, 100 - waterUsageLiters / 100));
  const ecoScore = Math.max(0, Math.min(100, 100 - fertilizerUseKg / 5));
  const carbonScore = Math.max(0, Math.min(100, 100 - energyUseKwh / 10));
  const overallScore = Math.round((waterScore * 0.4 + ecoScore * 0.35 + carbonScore * 0.25));

  return {
    carbonScore,
    ecoScore,
    waterScore,
    overallScore,
    summary: `Sustainability score is ${overallScore}/100 based on water, fertilizer, and energy efficiency.`,
  };
};

export const toSustainabilityAgentResult = (input: SustainabilityInput, result: SustainabilityOutput): AgentResult<SustainabilityOutput> => ({
  agentId: "sustainability",
  status: "SUCCESS",
  summary: result.summary,
  confidence: 0.74,
  score: result.overallScore,
  data: result,
  errors: [],
  warnings: [],
  metadata: { farmData: input.farmData },
});
