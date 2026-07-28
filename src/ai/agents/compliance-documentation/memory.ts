export const createComplianceDocumentationMemory = (summary: string, data: unknown) => ({
  agentId: "compliance-documentation",
  summary,
  data,
});
