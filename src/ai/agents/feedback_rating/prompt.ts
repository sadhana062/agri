export const buildFeedbackRatingPrompt = (
  input: any,
  existingHistory: any
): string => {
  return `You are the Feedback & Buyer Rating Agent for AgriBridge Global.
Analyze post-transaction rating feedback and update the score/complaint history for this buyer:

Buyer Details:
- Name: ${input.buyerName ?? "N/A"}
- New Rating Received: ${input.rating}/5
- Comments: "${input.comments ?? ""}"
- Transaction Status: ${input.transactionStatus ?? "COMPLETED"}

Existing Rating History:
${JSON.stringify(existingHistory)}

Evaluate:
1. Recalculate the overall rating score (taking existing history and the new transaction rating into account).
2. Detect if there is a recurring complaint pattern (e.g. issues with quality, payment delay, clearance delays).
3. If overall score drops below 3.5, set lowRatingFlags to true.
4. Suggest recommendation adjustments for future matchmaking (e.g. "Deduct 20 matching score points for delayed payments").

Respond ONLY with a JSON object in this format:
{
  "updatedBuyerRating": number,
  "complaintPatternSummary": "Summary of recurring issues or positive notes",
  "lowRatingFlags": boolean,
  "recommendationAdjustments": ["adjustment rule 1", "adjustment rule 2"],
  "summary": "Brief summary of ratings audit"
}`;
};
