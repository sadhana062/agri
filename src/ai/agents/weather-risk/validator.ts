import { weatherRiskInputSchema } from "./types";

export const validateWeatherRiskInput = (input: unknown) => {
  return weatherRiskInputSchema.parse(input);
};
