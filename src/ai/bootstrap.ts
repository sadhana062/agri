import { FarmVerificationAgent } from "@/ai/agents/farm-verification/agent";
import { CropQualityInspectionAgent } from "@/ai/agents/crop-quality/agent";
import { WeatherRiskAgent } from "@/ai/agents/weather-risk/agent";
import { SustainabilityAgent } from "@/ai/agents/sustainability/agent";
import { MarketIntelligenceAgent } from "@/ai/agents/market-intelligence/agent";
import { BuyerMatchingAgent } from "@/ai/agents/buyer-matching/agent";
import { SmartNegotiationAgent } from "@/ai/agents/smart-negotiation/agent";
import { LogisticsShippingAgent } from "@/ai/agents/logistics-shipping/agent";
import { ComplianceDocumentationAgent } from "@/ai/agents/compliance-documentation/agent";
import { FinancialAssistanceAgent } from "@/ai/agents/financial-assistance/agent";
import { YieldForecastingAgent } from "@/ai/agents/yield_forecasting/agent";
import { InsuranceRecommendationAgent } from "@/ai/agents/insurance_recommendation/agent";
import { FeedbackRatingAgent } from "@/ai/agents/feedback_rating/agent";
import { PackagingLabelingAgent } from "@/ai/agents/packaging_labeling/agent";
import { FarmerAnalyticsAgent } from "@/ai/agents/farmer_analytics/agent";

export const bootstrapAgents = () => [
  new FarmVerificationAgent(),
  new CropQualityInspectionAgent(),
  new WeatherRiskAgent(),
  new YieldForecastingAgent(),
  new MarketIntelligenceAgent(),
  new BuyerMatchingAgent(),
  new SmartNegotiationAgent(),
  new LogisticsShippingAgent(),
  new InsuranceRecommendationAgent(),
  new ComplianceDocumentationAgent(),
  new PackagingLabelingAgent(),
  new FinancialAssistanceAgent(),
  new FeedbackRatingAgent(),
  new FarmerAnalyticsAgent(),
];
