import { ComplianceDocumentationAgent } from "@/ai/agents/compliance-documentation/agent";
import { WeatherRiskAgent } from "@/ai/agents/weather-risk/agent";
import { MarketIntelligenceAgent } from "@/ai/agents/market-intelligence/agent";
import { BuyerMatchingAgent } from "@/ai/agents/buyer-matching/agent";
import { LogisticsShippingAgent } from "@/ai/agents/logistics-shipping/agent";
import { SustainabilityAgent } from "@/ai/agents/sustainability/agent";
import { FinancialAssistanceAgent } from "@/ai/agents/financial-assistance/agent";
import { SmartNegotiationAgent } from "@/ai/agents/smart-negotiation/agent";
import { FarmVerificationAgent } from "@/ai/agents/farm-verification/agent";
import { CropQualityInspectionAgent } from "@/ai/agents/crop-quality/agent";

export const bootstrapAgents = () => [
  new FarmVerificationAgent(),
  new CropQualityInspectionAgent(),
  new ComplianceDocumentationAgent(),
  new WeatherRiskAgent(),
  new MarketIntelligenceAgent(),
  new BuyerMatchingAgent(),
  new LogisticsShippingAgent(),
  new SustainabilityAgent(),
  new FinancialAssistanceAgent(),
  new SmartNegotiationAgent(),
];
