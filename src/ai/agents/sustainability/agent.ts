import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildSustainabilityPrompt } from "./prompt";
import { buildSustainabilityResult, toSustainabilityAgentResult } from "./service";
import { validateSustainabilityInput } from "./validator";
import { SustainabilityInput, SustainabilityOutput } from "./types";

export class SustainabilityAgent implements IAgent<SustainabilityInput, SustainabilityOutput> {
  id = "sustainability";
  name = "Sustainability";
  description = "Evaluates environmental sustainability through deterministic scoring formulas.";

  async run(input: SustainabilityInput, context?: AgentContext): Promise<AgentResult<SustainabilityOutput>> {
    const validated = validateSustainabilityInput(input);
    const prompt = buildSustainabilityPrompt(validated as unknown as Record<string, unknown>);
    const output = buildSustainabilityResult(validated);
    const result = toSustainabilityAgentResult(validated, output);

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
