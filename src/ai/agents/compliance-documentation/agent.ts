import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildComplianceDocumentationPrompt } from "./prompt";
import { buildComplianceDocumentationResult, toComplianceDocumentationAgentResult } from "./service";
import { validateComplianceDocumentationInput } from "./validator";
import { ComplianceDocumentationInput, ComplianceDocumentationOutput } from "./types";

export class ComplianceDocumentationAgent implements IAgent<ComplianceDocumentationInput, ComplianceDocumentationOutput> {
  id = "compliance-documentation";
  name = "Compliance Documentation";
  description = "Scores export readiness based on required documents and country-specific rules.";

  async run(input: ComplianceDocumentationInput, context?: AgentContext): Promise<AgentResult<ComplianceDocumentationOutput>> {
    const validated = validateComplianceDocumentationInput(input);
    const prompt = buildComplianceDocumentationPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildComplianceDocumentationResult(validated);
    const result = await toComplianceDocumentationAgentResult(validated, output);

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
