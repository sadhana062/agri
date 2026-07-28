import { AgentResult } from "@/ai/types/shared.types";
import { fetchMarketSignals } from "./market.tool";
import { MarketCountryScore, MarketIntelligenceInput, MarketIntelligenceOutput } from "./types";
import { callGemini } from "@/ai/lib/gemini";
import { buildMarketIntelligencePrompt } from "./prompt";

export const buildMarketIntelligenceResult = async (
  input: MarketIntelligenceInput
): Promise<MarketIntelligenceOutput> => {
  const prompt = buildMarketIntelligencePrompt(input as unknown as Record<string, unknown>);

  // Determine fallback output
  const rankings = await Promise.all(
    input.destinationCountries.map(async (country) => {
      const signal = await fetchMarketSignals(input.crop, country);
      const demandScore = signal.demandScore;
      const profitScore = Math.max(
        0,
        Math.min(
          100,
          Math.round(
            ((signal.avgPriceUsd * input.quantity - input.productionCost) /
              Math.max(input.productionCost, 1)) *
              10
          )
        )
      );
      const competitionScore = signal.competitionScore;
      const riskScore = signal.riskScore;
      const score = Math.round(
        demandScore * 0.35 +
          profitScore * 0.35 +
          (100 - competitionScore) * 0.15 +
          (100 - riskScore) * 0.15
      );

      return {
        country,
        score,
        demandScore,
        profitScore,
        competitionScore,
        riskScore,
        rationale: `Demand ${demandScore}/100, profit ${profitScore}/100, competition ${competitionScore}/100, risk ${riskScore}/100.`,
      } satisfies MarketCountryScore;
    })
  );

  rankings.sort((a, b) => b.score - a.score);

  const fallback: MarketIntelligenceOutput = {
    rankedCountries: rankings,
    bestCountry: rankings[0]?.country ?? null,
    summary: `Ranked ${input.destinationCountries.length} destinations for ${input.crop} based on weighted demand, profit, competition, and risk factors.`,
  };

  return callGemini<MarketIntelligenceOutput>(prompt, fallback, {
    responseMimeType: "application/json",
  });
};

export const toMarketIntelligenceAgentResult = async (
  input: MarketIntelligenceInput,
  result: MarketIntelligenceOutput
): Promise<AgentResult<MarketIntelligenceOutput>> => ({
  agentId: "market-intelligence",
  status: "SUCCESS",
  summary: result.summary,
  confidence: 0.85,
  score: result.rankedCountries[0]?.score ?? 0,
  data: result,
  errors: [],
  warnings: [],
  metadata: { crop: input.crop, quantity: input.quantity },
});
