import { z } from "zod";

export const financialAssistanceInputSchema = z.object({
  farmerProfile: z.object({
    location: z.string(),
    farmSizeHa: z.number(),
    creditScore: z.number(),
  }),
  projectedExportRevenue: z.number().nonnegative(),
});

export type FinancialAssistanceInput = z.infer<typeof financialAssistanceInputSchema>;

export interface FinancialAssistanceOutput {
  eligibility: Array<{ scheme: string; eligible: boolean; reason: string }>;
  suggestedProducts: Array<{ product: string; reason: string }>;
  summary: string;
}
