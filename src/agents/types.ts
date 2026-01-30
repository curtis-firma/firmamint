/**
 * Agent capabilities and configuration
 */
export interface AgentConfig {
  name: string;
  capabilities: string[];
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

/**
 * Agent task definition
 */
export interface AgentTask {
  id: string;
  type: string;
  description: string;
  context?: unknown;
  priority: number;
}

/**
 * Agent execution result
 */
export interface AgentResult {
  taskId: string;
  success: boolean;
  output: string;
  code?: string;
  artifacts?: Map<string, unknown>;
  suggestions?: string[];
}

/**
 * Code generation request
 */
export interface CodeGenerationRequest {
  prompt: string;
  language: string;
  framework?: string;
  constraints?: string[];
}

/**
 * Code analysis result
 */
export interface CodeAnalysis {
  complexity: number;
  suggestions: string[];
  issues: CodeIssue[];
  metrics: CodeMetrics;
}

export interface CodeIssue {
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  line?: number;
  file?: string;
}

export interface CodeMetrics {
  linesOfCode: number;
  functions: number;
  classes: number;
  dependencies: number;
}
