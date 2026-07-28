import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildLogisticsShippingPrompt } from "./prompt";
import { buildLogisticsShippingResult, toLogisticsShippingAgentResult } from "./service";
import { validateLogisticsShippingInput } from "./validator";
import { LogisticsShippingInput, LogisticsShippingOutput } from "./types";

export class LogisticsShippingAgent implements IAgent<LogisticsShippingInput, LogisticsShippingOutput> {
  id = "logistics-shipping";
  name = "Logistics Shipping";
  description = "Selects a shipment route, port, and transport mode for export logistics.";

  async run(input: LogisticsShippingInput, context?: AgentContext): Promise<AgentResult<LogisticsShippingOutput>> {
    const validated = validateLogisticsShippingInput(input);
    const prompt = buildLogisticsShippingPrompt(validated as unknown as Record<string, unknown>);
    const output = buildLogisticsShippingResult(validated);
    const result = toLogisticsShippingAgentResult(validated, output);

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
