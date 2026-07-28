import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildCropQualityPrompt } from "./prompt";
import { buildCropQualityResult, toCropQualityAgentResult } from "./service";
import { validateCropQualityInput } from "./validator";
import { CropQualityInput, CropQualityOutput } from "./types";

export class CropQualityInspectionAgent implements IAgent<CropQualityInput, CropQualityOutput> {
  id = "crop-quality";
  name = "Crop Quality Inspection";
  description = "Evaluates crop quality, grading, and defects using simulated computer vision inputs.";

  async run(input: CropQualityInput, context?: AgentContext): Promise<AgentResult<CropQualityOutput>> {
    const validated = validateCropQualityInput(input);
    const prompt = buildCropQualityPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildCropQualityResult(validated);
    const result = await toCropQualityAgentResult(validated, output);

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
