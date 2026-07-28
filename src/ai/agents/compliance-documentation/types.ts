import { z } from "zod";

export const complianceDocumentationInputSchema = z.object({
  orderDetails: z.object({
    orderId: z.string(),
    shipmentValue: z.number().nonnegative(),
    commodity: z.string(),
    quantity: z.number().nonnegative(),
  }),
  destinationCountry: z.string(),
  cropType: z.string(),
  hsCode: z.string().optional(),
  documents: z.object({
    commercialInvoice: z.boolean().default(false),
    packingList: z.boolean().default(false),
    certificateOfOrigin: z.boolean().default(false),
    phytosanitaryCertificate: z.boolean().default(false),
    exportLicense: z.boolean().default(false),
  }).optional(),
});

export type ComplianceDocumentationInput = z.infer<typeof complianceDocumentationInputSchema>;

export interface ComplianceDocumentationOutput {
  score: number;
  status: "READY" | "NEEDS_ATTENTION" | "BLOCKED";
  requiredDocuments: string[];
  missingDocuments: string[];
  countryRegulationMatches: Array<{
    country: string;
    matchedRule: string | null;
    notes: string;
  }>;
  summary: string;
}
