import { AgentResult } from "@/ai/types/shared.types";
import { FinancialAssistanceInput, FinancialAssistanceOutput } from "./types";

export const buildFinancialAssistanceResult = (input: FinancialAssistanceInput): FinancialAssistanceOutput => {
  const eligibleSchemes = [
    {
      scheme: "Export Growth Credit Facility",
      eligible: input.projectedExportRevenue > 50000 && input.farmerProfile.creditScore >= 650,
      reason: "Revenue outlook and credit profile support export financing.",
    },
    {
      scheme: "Climate Smart Input Support",
      eligible: input.farmerProfile.farmSizeHa >= 5,
      reason: "Larger farms are prioritized for sustainability-linked support.",
    },
    {
      scheme: "Agri Insurance Premium Subsidy",
      eligible: true,
      reason: "A starter insurance package is recommended for export risk mitigation.",
    },
  ];

  const suggestedProducts = [
    { product: "Seasonal working capital loan", reason: "Supports purchase of inputs and export logistics." },
    { product: "Export credit insurance", reason: "Protects against buyer default or delayed payment." },
  ];

  return {
    eligibility: eligibleSchemes,
    suggestedProducts,
    summary: `Financial assistance review completed for ${input.farmerProfile.location}; ${eligibleSchemes.filter((item) => item.eligible).length} schemes look suitable.`,
  };
};

export const toFinancialAssistanceAgentResult = (input: FinancialAssistanceInput, result: FinancialAssistanceOutput): AgentResult<FinancialAssistanceOutput> => ({
  agentId: "financial-assistance",
  status: "SUCCESS",
  summary: result.summary,
  confidence: 0.72,
  score: result.eligibility.filter((item) => item.eligible).length * 33,
  data: result,
  errors: [],
  warnings: [],
  metadata: { location: input.farmerProfile.location },
});
