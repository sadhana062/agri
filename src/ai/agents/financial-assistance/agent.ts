import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildFinancialAssistancePrompt } from "./prompt";
import { buildFinancialAssistanceResult, toFinancialAssistanceAgentResult } from "./service";
import { validateFinancialAssistanceInput } from "./validator";
import { FinancialAssistanceInput, FinancialAssistanceOutput } from "./types";

export class FinancialAssistanceAgent implements IAgent<FinancialAssistanceInput, FinancialAssistanceOutput> {
  id = "financial-assistance";
  name = "Financial Assistance";
  description = "Reviews financing opportunities and support schemes for export readiness.";

  async run(input: FinancialAssistanceInput, context?: AgentContext): Promise<AgentResult<FinancialAssistanceOutput>> {
    const validated = validateFinancialAssistanceInput(input);
    const prompt = buildFinancialAssistancePrompt(validated as unknown as Record<string, unknown>);
    const output = buildFinancialAssistanceResult(validated);
    const result = toFinancialAssistanceAgentResult(validated, output);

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
