import { z } from "zod";

export const farmerAnalyticsInputSchema = z.object({
  farmerId: z.string().optional().default("farmer-1"),
  farmerName: z.string().optional().default("Green Valley Cooperatives"),
  history: z.array(z.object({
    orderId: z.string(),
    date: z.string(),
    crop: z.string(),
    quantity: z.number(),
    revenue: z.number(),
    destination: z.string(),
    status: z.enum(["COMPLETED", "REJECTED", "IN_PROGRESS"]),
    rejectionReason: z.string().optional(),
  })).optional(),
});

export type FarmerAnalyticsInput = z.infer<typeof farmerAnalyticsInputSchema>;

export interface EarningsTrendItem {
  month: string;
  earnings: number;
  volumeKg: number;
}

export interface TopCropItem {
  cropName: string;
  revenue: number;
  gradeAPercent: number;
}

export interface TopMarketItem {
  country: string;
  revenue: number;
  demandScore: number;
}

export interface RejectionTrendItem {
  reason: string;
  count: number;
}

export interface FarmerAnalyticsOutput {
  earningsTrend: EarningsTrendItem[];
  topCrops: TopCropItem[];
  topMarkets: TopMarketItem[];
  rejectionTrends: RejectionTrendItem[];
  performanceSummary: string;
  downloadableReportUrl: string;
}
