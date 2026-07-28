export const createMarketIntelligenceMemory = (summary: string, data: unknown) => ({
  agentId: "market-intelligence",
  summary,
  data,
});
