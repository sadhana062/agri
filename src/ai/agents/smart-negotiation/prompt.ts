export const buildSmartNegotiationPrompt = (input: Record<string, unknown>): string => {
  return `You are the Smart Negotiation Agent for AgriBridge Global.
Generate a negotiation strategy, fair price recommendation, and counter-offer.

Negotiation Inputs:
- Farmer Target Price: $${input.targetPriceUsd ?? 0}
- Market Reference Price: $${input.marketReferencePriceUsd ?? 0}
- Buyer Budget: $${input.buyerBudgetUsd ?? 0}
- Negotiation Style: ${input.negotiationStyle ?? "flexible"}

Task:
Calculate a fair price (taking into account market reference and target price), a counter-offer for the buyer, and the probability of closing the deal (0-100%).
Provide a solid negotiation recommendation based on the negotiation style.

Respond ONLY with a JSON object in this format:
{
  "fairPriceUsd": number,
  "counterOfferUsd": number,
  "successProbability": number,
  "recommendation": "Detailed recommendation text"
}`;
};
