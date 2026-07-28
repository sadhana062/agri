export const createBuyerMatchingMemory = (summary: string, data: unknown) => ({
  agentId: "buyer-matching",
  summary,
  data,
});
