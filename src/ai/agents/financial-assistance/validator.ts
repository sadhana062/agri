import { financialAssistanceInputSchema } from "./types";

export const validateFinancialAssistanceInput = (input: unknown) => {
  return financialAssistanceInputSchema.parse(input);
};
