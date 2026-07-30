import { insuranceRecommendationInputSchema } from "./types";

export const validateInsuranceRecommendationInput = (input: unknown) => {
  return insuranceRecommendationInputSchema.parse(input);
};
