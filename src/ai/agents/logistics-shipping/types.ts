import { z } from "zod";

export const logisticsShippingInputSchema = z.object({
  originFarmLocation: z.string(),
  destinationCountry: z.string(),
  cargo: z.object({
    type: z.string(),
    weightKg: z.number().nonnegative(),
  }),
  urgency: z.enum(["standard", "expedited"]),
});

export type LogisticsShippingInput = z.infer<typeof logisticsShippingInputSchema>;

export interface LogisticsShippingOutput {
  nearestPort: string;
  selectedMode: "AIR" | "SEA";
  estimatedTransitDays: number;
  estimatedCostUsd: number;
  carbonEstimateKg: number;
  summary: string;
}
