import { cropQualityInputSchema } from "./types";

export const validateCropQualityInput = (input: unknown) => {
  return cropQualityInputSchema.parse(input);
};
