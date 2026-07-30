import { AgentResult } from "@/ai/types/shared.types";
import { FeedbackRatingInput, FeedbackRatingOutput } from "./types";
import { getBuyerRating, saveBuyerReview } from "@/ai/lib/ratings";
import { callClaude } from "@/ai/lib/claude";
import { buildFeedbackRatingPrompt } from "./prompt";

export const buildFeedbackRatingResult = async (
  input: FeedbackRatingInput
): Promise<FeedbackRatingOutput> => {
  const existingHistory = getBuyerRating(input.buyerName);

  // Persistence write
  const updatedRecord = saveBuyerReview(
    input.buyerName,
    input.rating,
    input.comments,
    input.transactionStatus
  );

  // Fallback calculation
  const newRating = updatedRecord.rating;
  const lowRatingFlags = newRating < 3.5;
  const adjustments: string[] = [];

  let complaintPatternSummary = "No recurring complaint patterns. Buyer holds positive reputation.";
  if (input.transactionStatus === "DELAYED") {
    complaintPatternSummary = "Detected payment delays or logistical shipment bottlenecks.";
    adjustments.push("Flag buyer as high-risk for payment terms; require pre-export deposits.");
  } else if (input.transactionStatus === "DISPUTED") {
    complaintPatternSummary = "Active quality or financial dispute reported.";
    adjustments.push("Deduct 25 points from compatibility score due to ongoing disputes.");
  }

  if (lowRatingFlags) {
    adjustments.push("Deduct 20 points from compatibility score until average score recovers above 3.5.");
  }

  const fallback: FeedbackRatingOutput = {
    updatedBuyerRating: newRating,
    complaintPatternSummary,
    lowRatingFlags,
    recommendationAdjustments: adjustments,
    summary: `Processed feedback for ${input.buyerName}. New average rating is ${newRating}/5 (${updatedRecord.count} total reviews). Status: ${input.transactionStatus}.`,
  };

  const prompt = buildFeedbackRatingPrompt(input as Record<string, unknown>, existingHistory);

  return callClaude<FeedbackRatingOutput>(prompt, fallback, {
    responseMimeType: "application/json",
    model: "claude-sonnet-5",
  });
};

export const toFeedbackRatingAgentResult = async (
  input: FeedbackRatingInput,
  result: FeedbackRatingOutput
): Promise<AgentResult<FeedbackRatingOutput>> => {
  const status = result.lowRatingFlags ? "PARTIAL" : "SUCCESS";
  return {
    agentId: "feedback_rating",
    status,
    summary: result.summary,
    confidence: 0.95,
    score: Math.round(result.updatedBuyerRating * 20),
    data: result,
    errors: [],
    warnings: result.lowRatingFlags ? ["Buyer rating is below the critical threshold (3.5/5)."] : [],
    metadata: {
      buyerName: input.buyerName,
      averageRating: result.updatedBuyerRating,
    },
  };
};
