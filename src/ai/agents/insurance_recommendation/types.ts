import { z } from "zod";

export const insuranceRecommendationInputSchema = z.object({
  cropType: z.string(),
  farmRiskProfile: z.object({
    score: z.number().optional().default(30),
    severity: z.string().optional().default("LOW"),
    alerts: z.array(z.string()).optional().default([]),
  }).optional(),
  shipmentRouteAndValue: z.object({
    route: z.string().optional().default("Nairobi to Dubai Port"),
    value: z.number().optional().default(20000),
  }).optional(),
});

export type InsuranceRecommendationInput = z.infer<typeof insuranceRecommendationInputSchema>;

export interface InsuranceProduct {
  productType: "CROP_LOSS" | "CARGO_DAMAGE" | "WEATHER_INDEXED" | "TRANSIT_DELAY";
  coverage: string;
  estimatedPremium: number;
  description: string;
}

export interface InsuranceRecommendationOutput {
  recommendedInsuranceProducts: InsuranceProduct[];
  estimatedPremiumsTotal: number;
  highRiskFlags: string[];
  summary: string;
}
