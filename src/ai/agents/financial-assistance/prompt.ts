export const buildFinancialAssistancePrompt = (input: Record<string, unknown>) => ({
  role: "financial-assistance",
  input,
  goal: "Assess financing options and recommend fit-for-purpose support schemes for export growth.",
});
