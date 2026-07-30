import { packagingLabelingInputSchema } from "./types";

export const validatePackagingLabelingInput = (input: unknown) => {
  return packagingLabelingInputSchema.parse(input);
};
