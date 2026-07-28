import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildWeatherRiskPrompt } from "./prompt";
import { buildWeatherRiskResult, toWeatherRiskAgentResult } from "./service";
import { validateWeatherRiskInput } from "./validator";
import { WeatherRiskInput, WeatherRiskOutput } from "./types";

export class WeatherRiskAgent implements IAgent<WeatherRiskInput, WeatherRiskOutput> {
  id = "weather-risk";
  name = "Weather Risk";
  description = "Uses forecast data to assess weather-driven export risk.";

  async run(input: WeatherRiskInput, context?: AgentContext): Promise<AgentResult<WeatherRiskOutput>> {
    const validated = validateWeatherRiskInput(input);
    const prompt = buildWeatherRiskPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildWeatherRiskResult(validated);
    const result = await toWeatherRiskAgentResult(validated, output);

    return {
      ...result,
      metadata: {
        ...(result.metadata ?? {}),
        context,
        prompt,
      },
    };
  }
}
