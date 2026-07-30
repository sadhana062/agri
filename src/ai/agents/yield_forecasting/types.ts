import { z } from "zod";

export const yieldForecastingInputSchema = z.object({
  cropType: z.string(),
  farmLocation: z.union([
    z.string(),
    z.object({
      lat: z.number(),
      lon: z.number(),
      region: z.string().optional(),
    }),
  ]),
  quantity: z.number().optional().default(1000),
  historicalYields: z.array(z.object({
    year: z.number(),
    yield: z.number(),
    rainfallMm: z.number(),
    temperatureC: z.number()
  })).optional(),
  soilData: z.object({
    ph: z.number(),
    nitrogen: z.number(),
    phosphorus: z.number(),
    potassium: z.number()
  }).optional(),
  weatherData: z.object({
    averageTemp: z.number(),
    averageRainfall: z.number()
  }).optional()
});

export type YieldForecastingInput = z.infer<typeof yieldForecastingInputSchema>;

export interface YieldForecastingOutput {
  predictedYield: number;
  estimatedHarvestReadyDate: string;
  shortfallRiskFlag: boolean;
  shortfallRiskSeverity: "LOW" | "MEDIUM" | "HIGH";
  factors: string[];
  summary: string;
}
