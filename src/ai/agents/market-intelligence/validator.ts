import { marketIntelligenceInputSchema } from "./types";

export const validateMarketIntelligenceInput = (input: unknown) => {
  return marketIntelligenceInputSchema.parse(input);
};
