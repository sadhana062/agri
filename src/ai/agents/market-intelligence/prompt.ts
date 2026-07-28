export const buildMarketIntelligencePrompt = (input: Record<string, unknown>): string => {
  return `You are the Market Intelligence Agent for AgriBridge Global.
Evaluate the international market opportunities for the following crop.

Market Details:
- Crop: ${input.crop ?? "N/A"}
- Quantity: ${input.quantity ?? 0}
- Production Cost: $${input.productionCost ?? 0}
- Candidate Destination Countries: ${JSON.stringify(input.destinationCountries ?? [])}

Task:
Calculate demand score (0-100), profit score (0-100 based on average prices vs production cost), competition score (0-100), risk score (0-100), and a total ranking score for each candidate country.
Rank the candidate countries from best to worst based on their total ranking score.

Respond ONLY with a JSON object in this format:
{
  "rankedCountries": [
    {
      "country": "string",
      "score": number,
      "demandScore": number,
      "profitScore": number,
      "competitionScore": number,
      "riskScore": number,
      "rationale": "string explanation of scores for this country"
    }
  ],
  "bestCountry": "string or null",
  "summary": "Brief analysis summary sentence"
}`;
};
