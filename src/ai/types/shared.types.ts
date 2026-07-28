import { z } from "zod";

export type AgentStatus = "SUCCESS" | "PARTIAL" | "FAILED";

export interface AgentContext {
  workflowId: string;
  stage?: string;
  priorResults?: Record<string, AgentResult<any>>;
  input?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  sharedData?: Record<string, any>;
}

export interface AgentResult<TData = Record<string, unknown>> {
  agentId: string;
  status: AgentStatus;
  summary: string;
  confidence: number;
  score?: number;
  data: TData;
  errors: string[];
  warnings: string[];
  metadata?: Record<string, unknown>;
}

export interface IAgent<TInput = Record<string, unknown>, TData = Record<string, unknown>> {
  id: string;
  name: string;
  description: string;
  run(input: TInput, context?: AgentContext): Promise<AgentResult<TData>>;
}

export const agentContextSchema = z.object({
  workflowId: z.string(),
  stage: z.string().optional(),
  priorResults: z.record(z.string(), z.any()).optional(),
  input: z.record(z.string(), z.any()).optional(),
  metadata: z.record(z.string(), z.any()).optional(),
  sharedData: z.record(z.string(), z.any()).optional(),
});
