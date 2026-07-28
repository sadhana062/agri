import { z } from "zod";

export const sustainabilityInputSchema = z.object({
  farmData: z.object({
    waterUsageLiters: z.number().nonnegative(),
    fertilizerUseKg: z.number().nonnegative(),
    energyUseKwh: z.number().nonnegative(),
  }),
});

export type SustainabilityInput = z.infer<typeof sustainabilityInputSchema>;

export interface SustainabilityOutput {
  carbonScore: number;
  ecoScore: number;
  waterScore: number;
  overallScore: number;
  summary: string;
}
