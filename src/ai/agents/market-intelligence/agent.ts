import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildMarketIntelligencePrompt } from "./prompt";
import { buildMarketIntelligenceResult, toMarketIntelligenceAgentResult } from "./service";
import { validateMarketIntelligenceInput } from "./validator";
import { MarketIntelligenceInput, MarketIntelligenceOutput } from "./types";

export class MarketIntelligenceAgent implements IAgent<MarketIntelligenceInput, MarketIntelligenceOutput> {
  id = "market-intelligence";
  name = "Market Intelligence";
  description = "Ranks export destinations using market signals and weighted profitability scoring.";

  async run(input: MarketIntelligenceInput, context?: AgentContext): Promise<AgentResult<MarketIntelligenceOutput>> {
    const validated = validateMarketIntelligenceInput(input);
    const prompt = buildMarketIntelligencePrompt(validated as unknown as Record<string, unknown>);
    const output = await buildMarketIntelligenceResult(validated);
    const result = await toMarketIntelligenceAgentResult(validated, output);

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
