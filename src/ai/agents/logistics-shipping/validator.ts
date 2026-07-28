import { logisticsShippingInputSchema } from "./types";

export const validateLogisticsShippingInput = (input: unknown) => {
  return logisticsShippingInputSchema.parse(input);
};
