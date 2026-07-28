import { z } from "zod";

export const weatherRiskInputSchema = z.object({
  farmLocation: z.object({
    lat: z.number(),
    lon: z.number(),
    region: z.string().optional(),
  }),
  cropType: z.string(),
});

export type WeatherRiskInput = z.infer<typeof weatherRiskInputSchema>;

export interface WeatherRiskOutput {
  score: number;
  severity: "LOW" | "MEDIUM" | "HIGH";
  harvestWindow: string;
  alerts: string[];
  forecastSummary: string;
}
