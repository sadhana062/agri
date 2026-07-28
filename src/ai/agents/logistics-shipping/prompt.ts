export const buildLogisticsShippingPrompt = (input: Record<string, unknown>) => ({
  role: "logistics-shipping",
  input,
  goal: "Recommend a shipment route and transport mode based on the origin, destination, cargo, and urgency.",
});
