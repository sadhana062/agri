import { complianceDocumentationInputSchema } from "./types";

export const validateComplianceDocumentationInput = (input: unknown) => {
  return complianceDocumentationInputSchema.parse(input);
};
