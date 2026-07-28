export const buildSustainabilityPrompt = (input: Record<string, unknown>) => ({
  role: "sustainability",
  input,
  goal: "Evaluate environmental sustainability across water, fertilizer, and energy usage.",
});
