export const buildBuyerMatchingPrompt = (
  input: Record<string, unknown>,
  buyersList: Array<{ id: string; companyName: string }> = []
): string => {
  return `You are the Buyer Matching Agent for AgriBridge Global.
Match the farmer's crop details with the candidate global buyers list.

Farmer's Profile:
- Crop: ${input.crop ?? "N/A"}
- Quantity: ${input.quantity ?? 0}
- Certifications: ${JSON.stringify(input.certifications ?? [])}
- Location: ${input.farmerLocation ?? "N/A"}
- Budget Range: ${JSON.stringify(input.budgetRange ?? {})}

Candidate Buyers Database:
${JSON.stringify(buyersList)}

Calculate a compatibility score (0-100) for each buyer in the database.
Match based on:
1. Crop type match (relevance).
2. Certification fit (buyers value organic or GlobalGAP certifications).
3. Budget compatibility.
4. Buyer ratings and complaint history (higher ratings increase score, low ratings or recurring complaints decrease it).
Provide reasons for each match. Rank matches from best to worst.

Respond ONLY with a JSON object in this format:
{
  "matches": [
    {
      "buyerId": "string",
      "buyerName": "string",
      "compatibilityScore": number,
      "reasons": ["string reasons why they match or mismatch"]
    }
  ],
  "summary": "Brief matching analysis summary sentence"
}`;
};
