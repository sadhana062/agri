import { AgentResult } from "@/ai/types/shared.types";
import { LogisticsShippingInput, LogisticsShippingOutput } from "./types";

const portLookup: Record<string, string> = {
  KENYA: "Mombasa Port",
  UAE: "Jebel Ali Port",
  UK: "Port of Felixstowe",
  USA: "Port of Los Angeles",
};

export const buildLogisticsShippingResult = (input: LogisticsShippingInput): LogisticsShippingOutput => {
  const nearestPort = portLookup[input.destinationCountry.toUpperCase()] ?? "Regional Hub Port";
  const isAir = input.urgency === "expedited" || input.cargo.weightKg > 10000;
  const estimatedTransitDays = isAir ? 3 : 12;
  const estimatedCostUsd = isAir ? 2800 + input.cargo.weightKg * 0.35 : 700 + input.cargo.weightKg * 0.08;
  const carbonEstimateKg = isAir ? input.cargo.weightKg * 0.8 : input.cargo.weightKg * 0.2;

  return {
    nearestPort,
    selectedMode: isAir ? "AIR" : "SEA",
    estimatedTransitDays,
    estimatedCostUsd: Math.round(estimatedCostUsd),
    carbonEstimateKg: Math.round(carbonEstimateKg),
    summary: `${input.cargo.type} shipment from ${input.originFarmLocation} to ${input.destinationCountry} via ${nearestPort} on ${isAir ? "air" : "sea"}.`,
  };
};

export const toLogisticsShippingAgentResult = (input: LogisticsShippingInput, result: LogisticsShippingOutput): AgentResult<LogisticsShippingOutput> => ({
  agentId: "logistics-shipping",
  status: "SUCCESS",
  summary: result.summary,
  confidence: 0.78,
  score: Math.round((100 - result.estimatedTransitDays) + result.estimatedCostUsd / 1000),
  data: result,
  errors: [],
  warnings: [],
  metadata: { destinationCountry: input.destinationCountry },
});
