import { AgentContext, AgentResult, IAgent } from "@/ai/types/shared.types";

export class Coordinator {
  constructor(
    private readonly agents: Record<string, IAgent<any, any>>,
    private readonly workflowAgentMap: Record<string, string[]> = {},
  ) {}

  async runWorkflow(
    workflowId: string,
    input: Record<string, unknown>,
    contextOverrides: Partial<AgentContext> = {},
  ): Promise<{ overallConfidence: number; results: AgentResult[]; failedAgents: string[]; sharedData: Record<string, any> }> {
    const agentIds = this.workflowAgentMap[workflowId] ?? [workflowId];
    const results: AgentResult[] = [];
    const failedAgents: string[] = [];
    const priorResults: Record<string, AgentResult<any>> = {};
    const sharedData: Record<string, any> = { ...input };

    const context: AgentContext = {
      workflowId,
      ...contextOverrides,
      input,
      priorResults,
      sharedData,
    };

    for (const agentId of agentIds) {
      const agent = this.agents[agentId];
      if (!agent) {
        continue;
      }

      // Pass context which contains priorResults and sharedData
      const agentResult = await agent.run(input, { ...context, priorResults, sharedData });
      
      // Sanitize/clean the result metadata to prevent circular dependency
      const sanitizedResult: AgentResult<any> = {
        ...agentResult,
        metadata: agentResult.metadata ? {
          ...agentResult.metadata,
          context: agentResult.metadata.context ? {
            workflowId: (agentResult.metadata.context as any).workflowId,
            stage: (agentResult.metadata.context as any).stage,
          } : undefined
        } : undefined
      };

      results.push(sanitizedResult);
      priorResults[agentId] = sanitizedResult;
      
      // Update the shared data object with the output of this agent
      sharedData[agentId] = sanitizedResult.data;

      if (sanitizedResult.status === "FAILED") {
        failedAgents.push(sanitizedResult.agentId);
      }
    }

    const overallConfidence = Number(
      results.reduce((sum, result) => sum + result.confidence, 0) / Math.max(results.length, 1),
    );

    return {
      overallConfidence,
      results,
      failedAgents,
      sharedData,
    };
  }
}
