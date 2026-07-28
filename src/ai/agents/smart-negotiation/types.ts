import { z } from "zod";

export const smartNegotiationInputSchema = z.object({
  targetPriceUsd: z.number().nonnegative(),
  marketReferencePriceUsd: z.number().nonnegative(),
  buyerBudgetUsd: z.number().nonnegative(),
  negotiationStyle: z.enum(["firm", "flexible"]).default("flexible"),
});

export type SmartNegotiationInput = z.infer<typeof smartNegotiationInputSchema>;

export interface SmartNegotiationOutput {
  fairPriceUsd: number;
  counterOfferUsd: number;
  successProbability: number;
  recommendation: string;
}
