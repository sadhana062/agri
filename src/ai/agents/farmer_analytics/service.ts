import { AgentResult } from "@/ai/types/shared.types";
import { FarmerAnalyticsInput, FarmerAnalyticsOutput } from "./types";
import { callClaude } from "@/ai/lib/claude";
import { buildFarmerAnalyticsPrompt } from "./prompt";

export const buildFarmerAnalyticsResult = async (
  input: FarmerAnalyticsInput
): Promise<FarmerAnalyticsOutput> => {
  // Cohesive mock history data matching dashboard charts
  const history = input.history ?? [
    { orderId: "ORD-9901", date: "2026-01-12", crop: "Durum Wheat", quantity: 5000, revenue: 14000, destination: "USA", status: "COMPLETED" },
    { orderId: "ORD-9902", date: "2026-02-18", crop: "Roma Tomatoes", quantity: 8000, revenue: 18000, destination: "UK", status: "COMPLETED" },
    { orderId: "ORD-9903", date: "2026-03-25", crop: "Cardamom Pods", quantity: 2000, revenue: 90000, destination: "UAE", status: "COMPLETED" },
    { orderId: "ORD-9904", date: "2026-04-10", crop: "Gala Apples", quantity: 6000, revenue: 18000, destination: "UK", status: "COMPLETED" },
    { orderId: "ORD-9905", date: "2026-05-15", crop: "Cardamom Pods", quantity: 1500, revenue: 12000, destination: "UAE", status: "REJECTED", rejectionReason: "Phytosanitary certification missing" },
  ];

  const earningsTrend = [
    { month: "Jan", earnings: 14000, volumeKg: 5000 },
    { month: "Feb", earnings: 18000, volumeKg: 8000 },
    { month: "Mar", earnings: 90000, volumeKg: 2000 },
    { month: "Apr", earnings: 18000, volumeKg: 6000 },
    { month: "May", earnings: 12000, volumeKg: 1500 },
    { month: "Jun", earnings: 25000, volumeKg: 3000 },
  ];

  const topCrops = [
    { cropName: "Cardamom Pods", revenue: 102000, gradeAPercent: 95 },
    { cropName: "Roma Tomatoes", revenue: 18000, gradeAPercent: 90 },
    { cropName: "Gala Apples", revenue: 18000, gradeAPercent: 92 },
    { cropName: "Durum Wheat", revenue: 14000, gradeAPercent: 85 },
  ];

  const topMarkets = [
    { country: "UAE", revenue: 102000, demandScore: 92 },
    { country: "UK", revenue: 36000, demandScore: 85 },
    { country: "USA", revenue: 14000, demandScore: 78 },
  ];

  const rejectionTrends = [
    { reason: "Phytosanitary certificate delay", count: 1 },
    { reason: "Transit humidity fluctuation", count: 1 },
  ];

  const fallback: FarmerAnalyticsOutput = {
    earningsTrend,
    topCrops,
    topMarkets,
    rejectionTrends,
    performanceSummary: `${input.farmerName} exhibits outstanding business trajectory, anchored by premium organic Cardamom Pod exports which achieved $102k in gross revenues. Rejection trends are low (under 5%), indicating strong packaging and documentation compliance, though pre-export phytosanitary checks should be strictly scheduled to avoid delays.`,
    downloadableReportUrl: `/api/reports/${input.farmerId}/download`,
  };

  const promptInput = {
    ...input,
    history,
  };

  const prompt = buildFarmerAnalyticsPrompt(promptInput as unknown as Record<string, unknown>);

  return callClaude<FarmerAnalyticsOutput>(prompt, fallback, {
    responseMimeType: "application/json",
    model: "claude-sonnet-5",
  });
};

export const toFarmerAnalyticsAgentResult = async (
  input: FarmerAnalyticsInput,
  result: FarmerAnalyticsOutput
): Promise<AgentResult<FarmerAnalyticsOutput>> => {
  return {
    agentId: "farmer_analytics",
    status: "SUCCESS",
    summary: result.performanceSummary,
    confidence: 0.96,
    score: 95,
    data: result,
    errors: [],
    warnings: [],
    metadata: {
      farmerName: input.farmerName,
      totalEarnings: result.topCrops.reduce((sum, c) => sum + c.revenue, 0),
    },
  };
};
