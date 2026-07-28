export interface MarketSignal {
  demandScore: number;
  competitionScore: number;
  riskScore: number;
  avgPriceUsd: number;
}

export const fetchMarketSignals = async (crop: string, country: string): Promise<MarketSignal> => {
  const seeded = `${crop}:${country}`.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return {
    demandScore: (seeded % 40) + 40,
    competitionScore: (seeded % 20) + 20,
    riskScore: (seeded % 15) + 10,
    avgPriceUsd: 1200 + (seeded % 300),
  };
};
