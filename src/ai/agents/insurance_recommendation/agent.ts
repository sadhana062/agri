import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildInsuranceRecommendationPrompt } from "./prompt";
import { buildInsuranceRecommendationResult, toInsuranceRecommendationAgentResult } from "./service";
import { validateInsuranceRecommendationInput } from "./validator";
import { InsuranceRecommendationInput, InsuranceRecommendationOutput } from "./types";

export class InsuranceRecommendationAgent implements IAgent<InsuranceRecommendationInput, InsuranceRecommendationOutput> {
  id = "insurance_recommendation";
  name = "Insurance Recommendation";
  description = "Evaluates risk data and shipment details to recommend crop and cargo insurance policies.";

  async run(input: InsuranceRecommendationInput, context?: AgentContext): Promise<AgentResult<InsuranceRecommendationOutput>> {
    // If input is lacking risk profile or shipment value, extract from context
    const weatherRisk = context?.sharedData?.["weather-risk"];
    const logistics = context?.sharedData?.["logistics-shipping"];
    
    const mergedInput: InsuranceRecommendationInput = {
      cropType: input.cropType || (context?.sharedData?.cropType as string) || "Crops",
      farmRiskProfile: {
        score: weatherRisk?.score ?? input.farmRiskProfile?.score ?? 30,
        severity: weatherRisk?.severity ?? input.farmRiskProfile?.severity ?? "LOW",
        alerts: weatherRisk?.alerts ?? input.farmRiskProfile?.alerts ?? [],
      },
      shipmentRouteAndValue: {
        route: logistics?.routeSelection?.join(" -> ") || input.shipmentRouteAndValue?.route || "Standard export route",
        value: context?.sharedData?.orderDetails?.shipmentValue ?? input.shipmentRouteAndValue?.value ?? 20000,
      },
    };

    const validated = validateInsuranceRecommendationInput(mergedInput);
    const prompt = buildInsuranceRecommendationPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildInsuranceRecommendationResult(validated);
    const result = await toInsuranceRecommendationAgentResult(validated, output);

    return {
      ...result,
      metadata: {
        ...(result.metadata ?? {}),
        context,
        prompt,
      },
    };
  }
}
