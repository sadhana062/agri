import { farmVerificationInputSchema } from "./types";

export const validateFarmVerificationInput = (input: unknown) => {
  return farmVerificationInputSchema.parse(input);
};
