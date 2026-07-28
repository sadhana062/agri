import { AgentResult } from "@/ai/types/shared.types";
import { SmartNegotiationInput, SmartNegotiationOutput } from "./types";
import { callGemini } from "@/ai/lib/gemini";
import { buildSmartNegotiationPrompt } from "./prompt";

export const buildSmartNegotiationResult = async (
  input: SmartNegotiationInput
): Promise<SmartNegotiationOutput> => {
  const prompt = buildSmartNegotiationPrompt(input as unknown as Record<string, unknown>);

  // Fallback calculations
  const fairPriceUsd = Math.round(input.marketReferencePriceUsd * 0.9 + input.targetPriceUsd * 0.1);
  const discount = input.negotiationStyle === "firm" ? 0.05 : 0.1;
  const counterOfferUsd = Math.round(Math.min(input.buyerBudgetUsd, fairPriceUsd * (1 - discount)));
  const successProbability = Math.min(
    95,
    Math.max(20, Math.round(70 + (input.buyerBudgetUsd - fairPriceUsd) / 100))
  );

  const fallback: SmartNegotiationOutput = {
    fairPriceUsd,
    counterOfferUsd,
    successProbability,
    recommendation:
      successProbability > 70
        ? "Proceed with the counter-offer and keep the opening position firm."
        : "Present a more flexible concession package to close the deal.",
  };

  return callGemini<SmartNegotiationOutput>(prompt, fallback, {
    responseMimeType: "application/json",
  });
};

export const toSmartNegotiationAgentResult = async (
  input: SmartNegotiationInput,
  result: SmartNegotiationOutput
): Promise<AgentResult<SmartNegotiationOutput>> => ({
  agentId: "smart-negotiation",
  status: "SUCCESS",
  summary: `Recommended counter-offer of $${result.counterOfferUsd} with a ${result.successProbability}% success probability.`,
  confidence: 0.8,
  score: result.successProbability,
  data: result,
  errors: [],
  warnings: [],
  metadata: { negotiationStyle: input.negotiationStyle },
});
