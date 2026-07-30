import { feedbackRatingInputSchema } from "./types";

export const validateFeedbackRatingInput = (input: unknown) => {
  return feedbackRatingInputSchema.parse(input);
};
