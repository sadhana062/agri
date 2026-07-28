import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildSmartNegotiationPrompt } from "./prompt";
import { buildSmartNegotiationResult, toSmartNegotiationAgentResult } from "./service";
import { validateSmartNegotiationInput } from "./validator";
import { SmartNegotiationInput, SmartNegotiationOutput } from "./types";

export class SmartNegotiationAgent implements IAgent<SmartNegotiationInput, SmartNegotiationOutput> {
  id = "smart-negotiation";
  name = "Smart Negotiation";
  description = "Calculates fair pricing and negotiation strategy using market conditions and buyer context.";

  async run(input: SmartNegotiationInput, context?: AgentContext): Promise<AgentResult<SmartNegotiationOutput>> {
    const validated = validateSmartNegotiationInput(input);
    const prompt = buildSmartNegotiationPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildSmartNegotiationResult(validated);
    const result = await toSmartNegotiationAgentResult(validated, output);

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
