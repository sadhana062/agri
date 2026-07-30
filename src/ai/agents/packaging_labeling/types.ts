import { z } from "zod";

export const packagingLabelingInputSchema = z.object({
  cropType: z.string(),
  destinationCountry: z.string(),
  shipmentDuration: z.number().optional().default(7),
});

export type PackagingLabelingInput = z.infer<typeof packagingLabelingInputSchema>;

export interface PackagingLabelingOutput {
  labelingRequirements: string[];
  recommendedPackaging: string;
  labelTemplate: string;
  complianceFlag: boolean;
  summary: string;
}
