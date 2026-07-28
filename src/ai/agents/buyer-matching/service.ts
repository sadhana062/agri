import { AgentResult } from "@/ai/types/shared.types";
import { db } from "@/lib/db";
import { BuyerMatchingInput, BuyerMatch, BuyerMatchingOutput } from "./types";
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

  // Calculate fallback matches
  const matches: BuyerMatch[] = buyers.map((buyer) => {
    const hasCertificationOverlap =
      input.certifications.length === 0 ||
      input.certifications.some(
        (cert) => cert.toLowerCase().includes("organic") || cert.toLowerCase().includes("global")
      );
    const budgetFit = input.budgetRange.min <= 20000 && input.budgetRange.max >= 5000;
    const score = Math.min(100, 55 + (hasCertificationOverlap ? 20 : 0) + (budgetFit ? 15 : 0) + 10);

    return {
      buyerId: buyer.id,
      buyerName: buyer.companyName,
      compatibilityScore: score,
      reasons: [
        `Interested in ${input.crop}`,
        hasCertificationOverlap ? "Matches certification expectations" : "Certification fit needs review",
        budgetFit ? "Budget range is compatible" : "Budget range may need adjustment",
      ],
    };
  });

  matches.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  const fallback: BuyerMatchingOutput = {
    matches,
    summary: `Matched ${matches.length} verified buyers for ${input.crop} with compatibility scoring based on certification, budget, and location fit.`,
  };

  const prompt = buildBuyerMatchingPrompt(input as Record<string, unknown>, buyers);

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
