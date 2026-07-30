import { z } from "zod";

export const feedbackRatingInputSchema = z.object({
  buyerId: z.string(),
  buyerName: z.string(),
  rating: z.number().min(1).max(5),
  comments: z.string().optional().default(""),
  transactionStatus: z.enum(["COMPLETED", "DELAYED", "DISPUTED"]).optional().default("COMPLETED"),
});

export type FeedbackRatingInput = z.infer<typeof feedbackRatingInputSchema>;

export interface FeedbackRatingOutput {
  updatedBuyerRating: number;
  complaintPatternSummary: string;
  lowRatingFlags: boolean;
  recommendationAdjustments: string[];
  summary: string;
}
