import { z } from "zod";

export const farmVerificationInputSchema = z.object({
  farmName: z.string(),
  farmLocation: z.union([
    z.string(),
    z.object({
      lat: z.number(),
      lon: z.number(),
      region: z.string().optional(),
    }),
  ]),
  farmSize: z.number().nonnegative(),
  certifications: z.array(z.string()).default([]),
});

export type FarmVerificationInput = z.infer<typeof farmVerificationInputSchema>;

export interface FarmVerificationOutput {
  status: "VERIFIED" | "PENDING" | "REJECTED";
  missingItems: string[];
  verifiedCertifications: string[];
  summary: string;
}
