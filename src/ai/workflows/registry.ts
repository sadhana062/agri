import { IAgent } from "@/ai/types/shared.types";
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

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  agents: IAgent<any, any>[];
}

export const workflowRegistry: WorkflowDefinition[] = [
  {
    id: "export-readiness",
    name: "Export Readiness",
    description: "Assess compliance and export readiness for a farmer shipment through the 15-agent pipeline.",
    agents: [
      new FarmVerificationAgent(),
      new CropQualityInspectionAgent(),
      new WeatherRiskAgent(),
      new YieldForecastingAgent(), // after Weather & Risk, before Market Intelligence
      new SustainabilityAgent(),
      new MarketIntelligenceAgent(),
      new BuyerMatchingAgent(),
      new SmartNegotiationAgent(),
      new LogisticsShippingAgent(),
      new InsuranceRecommendationAgent(), // after Logistics & Shipping and Weather & Risk
      new ComplianceDocumentationAgent(),
      new PackagingLabelingAgent(), // after Compliance & Documentation
      new FinancialAssistanceAgent(),
      new FeedbackRatingAgent(), // post-pipeline/separately but in report
      new FarmerAnalyticsAgent(), // runs independently/aggregated in report
    ],
  },
  {
    id: "shipping-planning",
    name: "Shipping Planning",
    description: "Evaluate logistics and weather conditions for a shipment plan.",
    agents: [
      new ComplianceDocumentationAgent(),
      new WeatherRiskAgent(),
      new LogisticsShippingAgent(),
      new InsuranceRecommendationAgent(),
      new PackagingLabelingAgent(),
    ],
  },
  {
    id: "market-entry",
    name: "Market Entry",
    description: "Rank destination markets and identify compatible buyers.",
    agents: [
      new MarketIntelligenceAgent(),
      new BuyerMatchingAgent(),
      new FeedbackRatingAgent(),
      new SmartNegotiationAgent(),
    ],
  },
  {
    id: "finance-sustainability",
    name: "Finance Sustainability",
    description: "Review sustainability posture and financing support needs.",
    agents: [
      new SustainabilityAgent(),
      new FinancialAssistanceAgent(),
      new FarmerAnalyticsAgent(),
    ],
  },
];
