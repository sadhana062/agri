import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";
import { buildFarmerAnalyticsPrompt } from "./prompt";
import { buildFarmerAnalyticsResult, toFarmerAnalyticsAgentResult } from "./service";
import { validateFarmerAnalyticsInput } from "./validator";
import { FarmerAnalyticsInput, FarmerAnalyticsOutput } from "./types";

export class FarmerAnalyticsAgent implements IAgent<FarmerAnalyticsInput, FarmerAnalyticsOutput> {
  id = "farmer_analytics";
  name = "Farmer Analytics Dashboard";
  description = "Aggregates farm sales records, export history, and rejection rates into analytics dashboard data.";

  async run(input: FarmerAnalyticsInput, context?: AgentContext): Promise<AgentResult<FarmerAnalyticsOutput>> {
    // Read from context if direct parameters are missing
    const mergedInput: FarmerAnalyticsInput = {
      farmerId: input.farmerId || (context?.sharedData?.farmerId as string) || "farmer-1",
      farmerName: input.farmerName || (context?.sharedData?.farmName as string) || "Green Valley Cooperatives",
      history: input.history || undefined,
    };

    const validated = validateFarmerAnalyticsInput(mergedInput);
    const prompt = buildFarmerAnalyticsPrompt(validated as unknown as Record<string, unknown>);
    const output = await buildFarmerAnalyticsResult(validated);
    const result = await toFarmerAnalyticsAgentResult(validated, output);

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
