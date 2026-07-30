import { farmerAnalyticsInputSchema } from "./types";

export const validateFarmerAnalyticsInput = (input: unknown) => {
  return farmerAnalyticsInputSchema.parse(input);
};
