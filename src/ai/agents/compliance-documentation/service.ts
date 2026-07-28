import { AgentResult } from "@/ai/types/shared.types";
import { ComplianceDocumentationInput, ComplianceDocumentationOutput } from "./types";
import { callGemini } from "@/ai/lib/gemini";
import { buildComplianceDocumentationPrompt } from "./prompt";

const REQUIRED_DOCUMENTS: Array<{ key: keyof NonNullable<ComplianceDocumentationInput["documents"]>; label: string }> = [
  { key: "commercialInvoice", label: "Commercial Invoice" },
  { key: "packingList", label: "Packing List" },
  { key: "certificateOfOrigin", label: "Certificate of Origin" },
  { key: "phytosanitaryCertificate", label: "Phytosanitary Certificate" },
  { key: "exportLicense", label: "Export License" },
];

const countryRegulationRules: Record<string, { rule: string; notes: string }> = {
  UAE: { rule: "importer-license-check", notes: "Verify importer registration and customs clearance documentation." },
  UK: { rule: "phytosanitary-check", notes: "Confirm phytosanitary certificate and plant health compliance." },
  USA: { rule: "us-customs-docs", notes: "Confirm customs paperwork and sanitary documentation." },
  KENYA: { rule: "kenya-import-registration", notes: "Check importer registration and product compliance documentation." },
};

export const buildComplianceDocumentationResult = async (
  input: ComplianceDocumentationInput,
): Promise<ComplianceDocumentationOutput> => {
  const prompt = buildComplianceDocumentationPrompt(input as unknown as Record<string, unknown>);

  // Determine fallback output
  const docs = input.documents ?? {
    commercialInvoice: false,
    packingList: false,
    certificateOfOrigin: false,
    phytosanitaryCertificate: false,
    exportLicense: false,
  };

  const missingDocuments = REQUIRED_DOCUMENTS.filter(({ key }) => !docs[key]).map(({ label }) => label);
  const presentCount = REQUIRED_DOCUMENTS.length - missingDocuments.length;
  const score = Math.round((presentCount / REQUIRED_DOCUMENTS.length) * 100);

  const countryRegulationMatches = Object.entries(countryRegulationRules)
    .filter(([country]) => country.toLowerCase() === input.destinationCountry.toLowerCase())
    .map(([country, rule]) => ({
      country,
      matchedRule: rule.rule,
      notes: rule.notes,
    }));

  if (countryRegulationMatches.length === 0) {
    countryRegulationMatches.push({
      country: input.destinationCountry,
      matchedRule: "todo-expand-ruleset",
      notes: "No country-specific rule configured yet. TODO: expand the static ruleset.",
    });
  }

  const status = missingDocuments.length === 0 ? "READY" : missingDocuments.length <= 2 ? "NEEDS_ATTENTION" : "BLOCKED";

  const fallback: ComplianceDocumentationOutput = {
    score,
    status,
    requiredDocuments: REQUIRED_DOCUMENTS.map(({ label }) => label),
    missingDocuments,
    countryRegulationMatches,
    summary: `${presentCount}/${REQUIRED_DOCUMENTS.length} required documents present for ${input.orderDetails.commodity} export.`,
  };

  return callGemini<ComplianceDocumentationOutput>(prompt, fallback, {
    responseMimeType: "application/json",
  });
};

export const toComplianceDocumentationAgentResult = async (
  input: ComplianceDocumentationInput,
  result: ComplianceDocumentationOutput,
): Promise<AgentResult<ComplianceDocumentationOutput>> => ({
  agentId: "compliance-documentation",
  status: result.status === "READY" ? "SUCCESS" : result.status === "NEEDS_ATTENTION" ? "PARTIAL" : "FAILED",
  summary: result.summary,
  confidence: Math.max(0.5, Math.min(0.98, result.score / 100)),
  score: result.score,
  data: result,
  errors: result.status === "BLOCKED" ? ["Required documents are still missing."] : [],
  warnings: result.missingDocuments.length > 0 ? [`Missing documents: ${result.missingDocuments.join(", ")}`] : [],
  metadata: {
    destinationCountry: input.destinationCountry,
    cropType: input.cropType,
    hsCode: input.hsCode ?? null,
  },
});
