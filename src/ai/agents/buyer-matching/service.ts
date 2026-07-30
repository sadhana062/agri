import { AgentResult } from "@/ai/types/shared.types";
import { db } from "@/lib/db";
import { BuyerMatchingInput, BuyerMatch, BuyerMatchingOutput } from "./types";
import { getBuyerRating } from "@/ai/lib/ratings";
import { callGemini } from "@/ai/lib/gemini";
import { buildBuyerMatchingPrompt } from "./prompt";

export const buildBuyerMatchingResult = async (
  input: BuyerMatchingInput
): Promise<BuyerMatchingOutput> => {
  const buyers = await db.company.findMany({
    where: { isVerified: true },
    select: { id: true, companyName: true },
    take: 10,
  });

  const buyersWithRatings = buyers.map((b) => {
    const ratingRecord = getBuyerRating(b.companyName);
    return {
      id: b.id,
      companyName: b.companyName,
      rating: ratingRecord.rating,
      ratingCount: ratingRecord.count,
      latestComments: ratingRecord.comments.slice(0, 2),
    };
  });

  // Calculate fallback matches
  const matches: BuyerMatch[] = buyers.map((buyer) => {
    const hasCertificationOverlap =
      input.certifications.length === 0 ||
      input.certifications.some(
        (cert) => cert.toLowerCase().includes("organic") || cert.toLowerCase().includes("global")
      );
    const budgetFit = input.budgetRange.min <= 20000 && input.budgetRange.max >= 5000;
    
    const ratingRecord = getBuyerRating(buyer.companyName);
    const rating = ratingRecord.rating;
    
    let ratingModifier = 0;
    const ratingReason = `Buyer rating is ${rating}/5 (${ratingRecord.count} reviews)`;
    if (rating >= 4.5) {
      ratingModifier = 10;
    } else if (rating < 3.5) {
      ratingModifier = -20;
    }
    
    const score = Math.min(
      100,
      Math.max(0, 50 + (hasCertificationOverlap ? 15 : 0) + (budgetFit ? 10 : 0) + ratingModifier + 15)
    );

    return {
      buyerId: buyer.id,
      buyerName: buyer.companyName,
      compatibilityScore: score,
      rating,
      reasons: [
        `Interested in ${input.crop}`,
        hasCertificationOverlap ? "Matches certification expectations" : "Certification fit needs review",
        budgetFit ? "Budget range is compatible" : "Budget range may need adjustment",
        ratingReason,
        ...(ratingRecord.comments.length > 0 ? [`Feedback: "${ratingRecord.comments[0]}"`] : []),
      ],
    };
  });

  matches.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  const fallback: BuyerMatchingOutput = {
    matches,
    summary: `Matched ${matches.length} verified buyers for ${input.crop} with compatibility scoring based on certification, budget, and buyer transaction rating feedback loop.`,
  };

  const prompt = buildBuyerMatchingPrompt(input as Record<string, unknown>, buyersWithRatings);

  return callGemini<BuyerMatchingOutput>(prompt, fallback, {
    responseMimeType: "application/json",
  });
};

export const toBuyerMatchingAgentResult = async (
  input: BuyerMatchingInput,
  result: BuyerMatchingOutput
): Promise<AgentResult<BuyerMatchingOutput>> => ({
  agentId: "buyer-matching",
  status: "SUCCESS",
  summary: result.summary,
  confidence: 0.8,
  score: result.matches[0]?.compatibilityScore ?? 0,
  data: result,
  errors: [],
  warnings: result.matches.length === 0 ? ["No verified buyers were found."] : [],
  metadata: { crop: input.crop, farmerLocation: input.farmerLocation },
});
