import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildFeedbackRatingPrompt } from "./prompt";
import { buildFeedbackRatingResult, toFeedbackRatingAgentResult } from "./service";
import { validateFeedbackRatingInput } from "./validator";
import { FeedbackRatingInput, FeedbackRatingOutput } from "./types";

export class FeedbackRatingAgent implements IAgent<FeedbackRatingInput, FeedbackRatingOutput> {
  id = "feedback_rating";
  name = "Feedback & Buyer Rating";
  description = "Collects buyer transaction outcome ratings and logs complaint patterns for matching loops.";

  async run(input: FeedbackRatingInput, context?: AgentContext): Promise<AgentResult<FeedbackRatingOutput>> {
    // Read from context if direct parameters are missing
    const mergedInput: FeedbackRatingInput = {
      buyerId: input.buyerId || (context?.sharedData?.buyerMatching?.matches?.[0]?.buyerId as string) || "buyer-1",
      buyerName: input.buyerName || (context?.sharedData?.buyerMatching?.matches?.[0]?.buyerName as string) || "Apex Agro Logistics",
      rating: input.rating ?? 5,
      comments: input.comments ?? "Smooth trade completion.",
      transactionStatus: input.transactionStatus ?? "COMPLETED",
    };

    const validated = validateFeedbackRatingInput(mergedInput);
    const prompt = buildFeedbackRatingPrompt(validated as unknown as Record<string, unknown>, {});
    const output = await buildFeedbackRatingResult(validated);
    const result = await toFeedbackRatingAgentResult(validated, output);

    return {
      ...result,
      metadata: {
        ...(result.metadata ?? {}),
        context,
        prompt,
      },
    };
  }
}
