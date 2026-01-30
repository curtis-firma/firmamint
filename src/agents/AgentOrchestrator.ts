import { AgenticProgrammer } from './AgenticProgrammer';
import { AgentTask, AgentResult } from './types';

/**
 * AgentOrchestrator manages multiple agentic programmers
 */
export class AgentOrchestrator {
  private agents: Map<string, AgenticProgrammer>;
  private activeAgents: Set<string>;

  constructor() {
    this.agents = new Map();
    this.activeAgents = new Set();
  }

  /**
   * Register an agent
   */
  registerAgent(name: string, agent: AgenticProgrammer): void {
    this.agents.set(name, agent);
    console.log(`✓ Agent "${name}" registered`);
  }

  /**
   * Activate an agent
   */
  activateAgent(name: string): void {
    if (this.agents.has(name)) {
      this.activeAgents.add(name);
      console.log(`✓ Agent "${name}" activated`);
    } else {
      throw new Error(`Agent "${name}" not found`);
    }
  }

  /**
   * Deactivate an agent
   */
  deactivateAgent(name: string): void {
    this.activeAgents.delete(name);
    console.log(`Agent "${name}" deactivated`);
  }

  /**
   * Distribute task to best available agent
   */
  async distributeTask(task: AgentTask): Promise<AgentResult> {
    console.log(`Distributing task: ${task.description}`);

    // Simple distribution: use first active agent
    const agentName = Array.from(this.activeAgents)[0];
    if (!agentName) {
      throw new Error('No active agents available');
    }

    const agent = this.agents.get(agentName);
    if (!agent) {
      throw new Error(`Agent "${agentName}" not found`);
    }

    console.log(`Assigned to agent: ${agentName}`);
    return await agent.executeTask(task);
  }

  /**
   * Execute tasks in parallel across multiple agents
   */
  async executeTasks(tasks: AgentTask[]): Promise<AgentResult[]> {
    console.log(`\nExecuting ${tasks.length} tasks across agents...`);

    const results: AgentResult[] = [];
    const activeAgentList = Array.from(this.activeAgents);

    if (activeAgentList.length === 0) {
      throw new Error('No active agents available');
    }

    // Distribute tasks among active agents
    for (let i = 0; i < tasks.length; i++) {
      const agentName = activeAgentList[i % activeAgentList.length];
      const agent = this.agents.get(agentName);

      if (agent) {
        const result = await agent.executeTask(tasks[i]);
        results.push(result);
      }
    }

    console.log(`✓ All tasks completed. ${results.filter(r => r.success).length}/${results.length} successful`);
    return results;
  }

  /**
   * Get agent status
   */
  getAgentStatus(): Map<string, boolean> {
    const status = new Map<string, boolean>();
    for (const [name] of this.agents) {
      status.set(name, this.activeAgents.has(name));
    }
    return status;
  }

  /**
   * Get all registered agents
   */
  getAgents(): Map<string, AgenticProgrammer> {
    return this.agents;
  }
}
