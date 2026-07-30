export const buildInsuranceRecommendationPrompt = (input: any): string => {
  return `You are the Insurance Recommendation Agent for AgriBridge Global.
Recommend appropriate crop and shipment/cargo insurance based on the following risk profile and shipment details:

Crop details:
- Crop Type: ${input.cropType ?? "N/A"}

Farm Risk Profile (from Weather & Risk Agent):
- Risk Score: ${input.farmRiskProfile?.score ?? "N/A"}
- Severity: ${input.farmRiskProfile?.severity ?? "N/A"}
- Risk Alerts: ${JSON.stringify(input.farmRiskProfile?.alerts ?? [])}

Shipment Route and Value (from Logistics Agent):
- Route: ${input.shipmentRouteAndValue?.route ?? "N/A"}
- Value: $${input.shipmentRouteAndValue?.value ?? 0}

Evaluate:
1. Recommend crop loss and shipment cargo insurance products.
2. Estimate reasonable premiums based on risk severity (higher risk leads to higher premiums, typically 1.5% to 5% of shipment value).
3. Identify high-risk factors that justify policy coverage.
4. Format recommendations cleanly.

Respond ONLY with a JSON object in this format:
{
  "recommendedInsuranceProducts": [
    {
      "productType": "CROP_LOSS" | "CARGO_DAMAGE" | "WEATHER_INDEXED" | "TRANSIT_DELAY",
      "coverage": "Coverage limit and conditions description",
      "estimatedPremium": number,
      "description": "Why this is recommended"
    }
  ],
  "estimatedPremiumsTotal": number,
  "highRiskFlags": ["risk flag 1", "risk flag 2"],
  "summary": "Brief analysis and recommendations summary"
}`;
};
