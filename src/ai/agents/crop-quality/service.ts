import { AgentResult } from "@/ai/types/shared.types";
import { CropQualityInput, CropQualityOutput } from "./types";
import { callGemini } from "@/ai/lib/gemini";
import { buildCropQualityPrompt } from "./prompt";

export const buildCropQualityResult = async (
  input: CropQualityInput
): Promise<CropQualityOutput> => {
  const prompt = buildCropQualityPrompt(input as unknown as Record<string, unknown>);

  // Determine fallback output
  const condition = input.cropCondition.toLowerCase();
  let qualityGrade: "A" | "B" | "C" = "A";
  let exportSuitabilityScore = 95;
  const detectedIssues: string[] = [];

  if (
    condition.includes("rot") ||
    condition.includes("mold") ||
    condition.includes("pest") ||
    condition.includes("insect") ||
    condition.includes("disease")
  ) {
    qualityGrade = "C";
    exportSuitabilityScore = 35;
    detectedIssues.push(`Severe issues: Pest or fungal damage detected in ${input.cropType}.`);
  } else if (
    condition.includes("spot") ||
    condition.includes("yellow") ||
    condition.includes("discolor") ||
    condition.includes("damage") ||
    condition.includes("bruise")
  ) {
    qualityGrade = "B";
    exportSuitabilityScore = 70;
    detectedIssues.push(`Moderate issues: Minor blemishes or leaf discoloration observed in ${input.cropType}.`);
  }

  const fallback: CropQualityOutput = {
    qualityGrade,
    detectedIssues,
    exportSuitabilityScore,
    summary:
      qualityGrade === "A"
        ? `${input.cropType} crop quality is excellent (Grade A), fully ready for international shipping.`
        : qualityGrade === "B"
        ? `${input.cropType} crop is graded B due to minor cosmetic defects. Suitable for specific markets.`
        : `${input.cropType} quality graded C. Unsuitable for export due to severe damage or pests.`,
  };

  return callGemini<CropQualityOutput>(prompt, fallback, {
    responseMimeType: "application/json",
  });
};

export const toCropQualityAgentResult = async (
  input: CropQualityInput,
  result: CropQualityOutput
): Promise<AgentResult<CropQualityOutput>> => ({
  agentId: "crop-quality",
  status: result.qualityGrade === "A" ? "SUCCESS" : result.qualityGrade === "B" ? "PARTIAL" : "FAILED",
  summary: result.summary,
  confidence: result.qualityGrade === "A" ? 0.92 : 0.85,
  score: result.exportSuitabilityScore,
  data: result,
  errors: result.qualityGrade === "C" ? result.detectedIssues : [],
  warnings: result.qualityGrade === "B" ? result.detectedIssues : [],
  metadata: {
    cropType: input.cropType,
    cropCondition: input.cropCondition,
  },
});
