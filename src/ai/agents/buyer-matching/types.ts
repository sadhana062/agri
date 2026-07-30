import { z } from "zod";

export const buyerMatchingInputSchema = z.object({
  crop: z.string(),
  quantity: z.number().nonnegative(),
  certifications: z.array(z.string()).default([]),
  farmerLocation: z.string(),
  budgetRange: z.object({
    min: z.number().nonnegative(),
    max: z.number().nonnegative(),
  }),
});

export type BuyerMatchingInput = z.infer<typeof buyerMatchingInputSchema>;

export interface BuyerMatch {
  buyerId: string;
  buyerName: string;
  compatibilityScore: number;
  reasons: string[];
  rating?: number;
}

export interface BuyerMatchingOutput {
  matches: BuyerMatch[];
  summary: string;
}
