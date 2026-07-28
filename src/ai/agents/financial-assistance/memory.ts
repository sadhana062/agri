export const createFinancialAssistanceMemory = (summary: string, data: unknown) => ({
  agentId: "financial-assistance",
  summary,
  data,
});
