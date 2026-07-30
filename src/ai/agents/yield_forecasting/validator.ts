import { yieldForecastingInputSchema } from "./types";

export const validateYieldForecastingInput = (input: unknown) => {
  return yieldForecastingInputSchema.parse(input);
};
