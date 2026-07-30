export const buildYieldForecastingPrompt = (input: any): string => {
  return `You are the Predictive Yield Forecasting Agent for AgriBridge Global.
Forecast the crop yield and estimate the harvest-ready date based on the following metrics:

Farm Details:
- Crop Type: ${input.cropType ?? "N/A"}
- Location: ${JSON.stringify(input.farmLocation ?? "N/A")}
- Target/Expected Quantity: ${input.quantity ?? 1000} kg/tons
- Soil Data: ${JSON.stringify(input.soilData ?? "N/A")}
- Weather Data: ${JSON.stringify(input.weatherData ?? "N/A")}
- Historical Yields: ${JSON.stringify(input.historicalYields ?? "N/A")}

Evaluate:
1. Predict the final harvest yield quantity (e.g. estimate how close it will be to the targeted quantity).
2. Calculate the estimated harvest-ready date (e.g. 45-60 days from now).
3. If the predicted yield is below 90% of the targeted quantity, flag a shortfall risk (shortfallRiskFlag: true) and determine the risk severity.
4. List the main growth factors influencing this prediction (e.g. soil pH, temp/rainfall deviations).

Respond ONLY with a JSON object in this format:
{
  "predictedYield": number,
  "estimatedHarvestReadyDate": "YYYY-MM-DD",
  "shortfallRiskFlag": boolean,
  "shortfallRiskSeverity": "LOW" | "MEDIUM" | "HIGH",
  "factors": ["factor 1", "factor 2"],
  "summary": "Brief summary explanation of the yield forecast"
}`;
};
