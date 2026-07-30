export const buildFarmerAnalyticsPrompt = (input: any): string => {
  return `You are the Farmer Analytics Dashboard Agent for AgriBridge Global.
Aggregate and analyze the history of export transaction runs for this farmer to produce a business summary and dashboard metrics:

Farmer Profile:
- Name: ${input.farmerName ?? "N/A"}
- History: ${JSON.stringify(input.history ?? [])}

Evaluate:
1. Aggregate total earnings by month (earningsTrend: [{ month, earnings, volumeKg }]).
2. List top crop performance metrics (topCrops: [{ cropName, revenue, gradeAPercent }]).
3. List top export market destinations (topMarkets: [{ country, revenue, demandScore }]).
4. Audit any rejection reasons or compliance blocks (rejectionTrends: [{ reason, count }]).
5. Write an executive summary of the farmer's growth and business health.

Respond ONLY with a JSON object in this format:
{
  "earningsTrend": [
    { "month": "Jan", "earnings": number, "volumeKg": number }
  ],
  "topCrops": [
    { "cropName": "Crop", "revenue": number, "gradeAPercent": number }
  ],
  "topMarkets": [
    { "country": "Country", "revenue": number, "demandScore": number }
  ],
  "rejectionTrends": [
    { "reason": "Reason string", "count": number }
  ],
  "performanceSummary": "Executive dashboard summary",
  "downloadableReportUrl": "/api/reports/farmer-1/download"
}`;
};
