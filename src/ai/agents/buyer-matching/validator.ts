import { buyerMatchingInputSchema } from "./types";

export const validateBuyerMatchingInput = (input: unknown) => {
  return buyerMatchingInputSchema.parse(input);
};
