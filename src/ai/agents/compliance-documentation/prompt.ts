export const buildComplianceDocumentationPrompt = (input: Record<string, unknown>): string => {
  return `You are the Compliance & Documentation Agent for AgriBridge Global.
Perform a document compliance audit for the crop export.

Compliance Details:
- Destination Country: ${input.destinationCountry ?? "N/A"}
- Crop Type: ${input.cropType ?? "N/A"}
- HS Code: ${input.hsCode ?? "N/A"}
- Provided Documents: ${JSON.stringify(input.documents ?? {})}
- Order Details: ${JSON.stringify(input.orderDetails ?? {})}

Required Documents:
- Commercial Invoice
- Packing List
- Certificate of Origin
- Phytosanitary Certificate
- Export License

Your task:
1. Verify which required documents are missing.
2. Provide a score (percentage of required documents present).
3. Determine status: "READY" (no missing documents), "NEEDS_ATTENTION" (1-2 missing), or "BLOCKED" (3+ missing).
4. Outline country-specific regulatory matching rules (e.g. check for UK/UAE/USA phytosanitary certificate verification, customs, or importer check).

Respond ONLY with a JSON object in this format:
{
  "score": number,
  "status": "READY" | "NEEDS_ATTENTION" | "BLOCKED",
  "requiredDocuments": ["Commercial Invoice", "Packing List", "Certificate of Origin", "Phytosanitary Certificate", "Export License"],
  "missingDocuments": ["list of missing documents"],
  "countryRegulationMatches": [
    {
      "country": "string",
      "matchedRule": "string",
      "notes": "string"
    }
  ],
  "summary": "Brief audit summary sentence"
}`;
};
