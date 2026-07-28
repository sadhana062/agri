import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildFarmVerificationPrompt } from "./prompt";
import { buildFarmVerificationResult, toFarmVerificationAgentResult } from "./service";
import { validateFarmVerificationInput } from "./validator";
import { FarmVerificationInput, FarmVerificationOutput } from "./types";

export class FarmVerificationAgent implements IAgent<FarmVerificationInput, FarmVerificationOutput> {
  id = "farm-verification";
  name = "Farm Verification";
  description = "Verifies whether a farm's profile and credentials satisfy international export standards.";

  async run(input: FarmVerificationInput, context?: AgentContext): Promise<AgentResult<FarmVerificationOutput>> {
    const validated = validateFarmVerificationInput(input);
    const prompt = buildFarmVerificationPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildFarmVerificationResult(validated);
    const result = await toFarmVerificationAgentResult(validated, output);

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
