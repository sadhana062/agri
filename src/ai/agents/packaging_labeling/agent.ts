import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildPackagingLabelingPrompt } from "./prompt";
import { buildPackagingLabelingResult, toPackagingLabelingAgentResult } from "./service";
import { validatePackagingLabelingInput } from "./validator";
import { PackagingLabelingInput, PackagingLabelingOutput } from "./types";

export class PackagingLabelingAgent implements IAgent<PackagingLabelingInput, PackagingLabelingOutput> {
  id = "packaging_labeling";
  name = "Packaging & Labeling";
  description = "Verifies packaging compliance and designs country-specific labels for export.";

  async run(input: PackagingLabelingInput, context?: AgentContext): Promise<AgentResult<PackagingLabelingOutput>> {
    // Read from context if direct parameters are missing
    const mergedInput: PackagingLabelingInput = {
      cropType: input.cropType || (context?.sharedData?.cropType as string) || "Cardamom",
      destinationCountry: input.destinationCountry || (context?.sharedData?.destinationCountry as string) || "UAE",
      shipmentDuration: input.shipmentDuration ?? (context?.sharedData?.["logistics-shipping"]?.transitDays as number) ?? 7,
    };

    const validated = validatePackagingLabelingInput(mergedInput);
    const prompt = buildPackagingLabelingPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildPackagingLabelingResult(validated);
    const result = await toPackagingLabelingAgentResult(validated, output);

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
