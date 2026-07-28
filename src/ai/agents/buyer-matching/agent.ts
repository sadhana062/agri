import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildBuyerMatchingPrompt } from "./prompt";
import { buildBuyerMatchingResult, toBuyerMatchingAgentResult } from "./service";
import { validateBuyerMatchingInput } from "./validator";
import { BuyerMatchingInput, BuyerMatchingOutput } from "./types";

export class BuyerMatchingAgent implements IAgent<BuyerMatchingInput, BuyerMatchingOutput> {
  id = "buyer-matching";
  name = "Buyer Matching";
  description = "Finds compatible verified buyers for an export shipment.";

  async run(input: BuyerMatchingInput, context?: AgentContext): Promise<AgentResult<BuyerMatchingOutput>> {
    const validated = validateBuyerMatchingInput(input);
    const prompt = buildBuyerMatchingPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildBuyerMatchingResult(validated);
    const result = await toBuyerMatchingAgentResult(validated, output);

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
