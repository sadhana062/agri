import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildYieldForecastingPrompt } from "./prompt";
import { buildYieldForecastingResult, toYieldForecastingAgentResult } from "./service";
import { validateYieldForecastingInput } from "./validator";
import { YieldForecastingInput, YieldForecastingOutput } from "./types";

export class YieldForecastingAgent implements IAgent<YieldForecastingInput, YieldForecastingOutput> {
  id = "yield_forecasting";
  name = "Predictive Yield Forecasting";
  description = "Forecasts crop yield before harvest based on soil, historical records, and weather models.";

  async run(input: YieldForecastingInput, context?: AgentContext): Promise<AgentResult<YieldForecastingOutput>> {
    const validated = validateYieldForecastingInput(input);
    const prompt = buildYieldForecastingPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildYieldForecastingResult(validated);
    const result = await toYieldForecastingAgentResult(validated, output);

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
