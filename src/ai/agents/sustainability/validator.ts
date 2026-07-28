import { sustainabilityInputSchema } from "./types";

export const validateSustainabilityInput = (input: unknown) => {
  return sustainabilityInputSchema.parse(input);
};
