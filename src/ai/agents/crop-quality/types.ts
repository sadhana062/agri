import { z } from "zod";

export const cropQualityInputSchema = z.object({
  cropType: z.string(),
  imageUrl: z.string().optional(),
  cropCondition: z.string().default("Healthy"),
});

export type CropQualityInput = z.infer<typeof cropQualityInputSchema>;

export interface CropQualityOutput {
  qualityGrade: "A" | "B" | "C";
  detectedIssues: string[];
  exportSuitabilityScore: number;
  summary: string;
}
