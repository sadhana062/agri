import { AgentResult } from "@/ai/types/shared.types";
import { InsuranceRecommendationInput, InsuranceRecommendationOutput, InsuranceProduct } from "./types";
import { callClaude } from "@/ai/lib/claude";
import { buildInsuranceRecommendationPrompt } from "./prompt";

export const buildInsuranceRecommendationResult = async (
  input: InsuranceRecommendationInput
): Promise<InsuranceRecommendationOutput> => {
  const value = input.shipmentRouteAndValue?.value ?? 20000;
  const riskSeverity = input.farmRiskProfile?.severity ?? "LOW";
  const riskScore = input.farmRiskProfile?.score ?? 30;

  // Let's build fallback products
  const products: InsuranceProduct[] = [];
  const highRiskFlags: string[] = [];

  // Cargo Insurance (standard)
  const cargoPremium = Math.round(value * 0.015); // 1.5%
  products.push({
    productType: "CARGO_DAMAGE",
    coverage: `Up to $${(value * 1.1).toLocaleString()} cargo damage, theft, or spoilage during transit`,
    estimatedPremium: cargoPremium,
    description: `Cargo insurance coverage standard transit route: ${input.shipmentRouteAndValue?.route ?? "export route"}.`,
  });

  // Weather Indexed/Crop Loss Insurance
  let cropPremiumRate = 0.01; // 1%
  if (riskSeverity === "HIGH") {
    cropPremiumRate = 0.045; // 4.5%
    highRiskFlags.push("High Weather Risk: Score of " + riskScore + "/100 indicates active weather threats.");
  } else if (riskSeverity === "MEDIUM") {
    cropPremiumRate = 0.025; // 2.5%
    highRiskFlags.push("Moderate Weather Risk: Weather anomalies could disrupt harvest schedules.");
  }
  
  const cropLossPremium = Math.round(value * cropPremiumRate);
  products.push({
    productType: "CROP_LOSS",
    coverage: `Protects against harvest loss up to $${value.toLocaleString()} due to certified drought or flood conditions`,
    estimatedPremium: cropLossPremium,
    description: `Indexed crop-loss policy scaled for a ${riskSeverity.toLowerCase()} weather risk profile.`,
  });

  if (value > 50000) {
    highRiskFlags.push("High Value Shipment: Value exceeding $50k requires extended transit delay clauses.");
    const transitPremium = Math.round(value * 0.005);
    products.push({
      productType: "TRANSIT_DELAY",
      coverage: `Covers up to $5,000 in storage/refrigeration overheads if shipping delay exceeds 72 hours`,
      estimatedPremium: transitPremium,
      description: "Added protection for temperature-controlled high value shipments.",
    });
  }

  const estimatedPremiumsTotal = products.reduce((sum, p) => sum + p.estimatedPremium, 0);

  const fallback: InsuranceRecommendationOutput = {
    recommendedInsuranceProducts: products,
    estimatedPremiumsTotal,
    highRiskFlags,
    summary: `Recommended ${products.length} insurance products protecting crop and cargo valued at $${value.toLocaleString()}. Total estimated premium: $${estimatedPremiumsTotal.toLocaleString()}.`,
  };

  const prompt = buildInsuranceRecommendationPrompt(input as Record<string, unknown>);

  return callClaude<InsuranceRecommendationOutput>(prompt, fallback, {
    responseMimeType: "application/json",
    model: "claude-sonnet-5",
  });
};

export const toInsuranceRecommendationAgentResult = async (
  input: InsuranceRecommendationInput,
  result: InsuranceRecommendationOutput
): Promise<AgentResult<InsuranceRecommendationOutput>> => {
  const status = result.highRiskFlags.length > 0 ? "PARTIAL" : "SUCCESS";
  return {
    agentId: "insurance_recommendation",
    status,
    summary: result.summary,
    confidence: 0.9,
    score: Math.max(0, 100 - result.highRiskFlags.length * 15),
    data: result,
    errors: [],
    warnings: result.highRiskFlags,
    metadata: {
      totalPremium: result.estimatedPremiumsTotal,
      numProducts: result.recommendedInsuranceProducts.length,
    },
  };
};
