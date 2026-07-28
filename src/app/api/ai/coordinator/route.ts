import { NextRequest, NextResponse } from "next/server";
import { Coordinator } from "@/ai/coordinator";
import { workflowRegistry } from "@/ai/workflows/registry";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const workflowId = body.workflowId ?? "export-readiness";
    const input = body.input ?? body;

    const workflow = workflowRegistry.find((entry) => entry.id === workflowId);
    if (!workflow) {
      return NextResponse.json({ error: `Unknown workflow: ${workflowId}` }, { status: 404 });
    }

    const agents = Object.fromEntries(workflow.agents.map((agent) => [agent.id, agent]));
    const workflowAgentMap = Object.fromEntries(workflowRegistry.map((entry) => [entry.id, entry.agents.map((agent) => agent.id)]));
    const coordinator = new Coordinator(agents, workflowAgentMap);

    const result = await coordinator.runWorkflow(workflowId, input, {
      workflowId,
      stage: body.stage,
      input,
      metadata: body.metadata,
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "AI coordinator failed" },
      { status: 400 },
    );
  }
}
