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
    description: "Assess compliance and export readiness for a farmer shipment through the 10-agent pipeline.",
    agents: [
      new FarmVerificationAgent(),
      new CropQualityInspectionAgent(),
      new WeatherRiskAgent(),
      new SustainabilityAgent(),
      new MarketIntelligenceAgent(),
      new BuyerMatchingAgent(),
      new SmartNegotiationAgent(),
      new LogisticsShippingAgent(),
      new ComplianceDocumentationAgent(),
      new FinancialAssistanceAgent(),
    ],
  },
  {
    id: "shipping-planning",
    name: "Shipping Planning",
    description: "Evaluate logistics and weather conditions for a shipment plan.",
    agents: [new ComplianceDocumentationAgent(), new WeatherRiskAgent(), new LogisticsShippingAgent()],
  },
  {
    id: "market-entry",
    name: "Market Entry",
    description: "Rank destination markets and identify compatible buyers.",
    agents: [new MarketIntelligenceAgent(), new BuyerMatchingAgent(), new SmartNegotiationAgent()],
  },
  {
    id: "finance-sustainability",
    name: "Finance Sustainability",
    description: "Review sustainability posture and financing support needs.",
    agents: [new SustainabilityAgent(), new FinancialAssistanceAgent()],
  },
];
