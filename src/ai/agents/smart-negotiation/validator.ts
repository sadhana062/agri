import { smartNegotiationInputSchema } from "./types";

export const validateSmartNegotiationInput = (input: unknown) => {
  return smartNegotiationInputSchema.parse(input);
};
