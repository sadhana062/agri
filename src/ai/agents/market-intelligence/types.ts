import { z } from "zod";

export const marketIntelligenceInputSchema = z.object({
  crop: z.string(),
  quantity: z.number().nonnegative(),
  productionCost: z.number().nonnegative(),
  destinationCountries: z.array(z.string()),
});

export type MarketIntelligenceInput = z.infer<typeof marketIntelligenceInputSchema>;

export interface MarketCountryScore {
  country: string;
  score: number;
  demandScore: number;
  profitScore: number;
  competitionScore: number;
  riskScore: number;
  rationale: string;
}

export interface MarketIntelligenceOutput {
  rankedCountries: MarketCountryScore[];
  bestCountry: string | null;
  summary: string;
}
