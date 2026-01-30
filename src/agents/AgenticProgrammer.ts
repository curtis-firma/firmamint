import { AgentConfig, AgentTask, AgentResult, CodeGenerationRequest, CodeAnalysis, CodeIssue } from './types';

/**
 * AgenticProgrammer provides AI-powered code generation and analysis
 */
export class AgenticProgrammer {
  private config: AgentConfig;
  private taskQueue: AgentTask[];
  private completedTasks: Map<string, AgentResult>;

  constructor(config: AgentConfig) {
    this.config = config;
    this.taskQueue = [];
    this.completedTasks = new Map();
  }

  /**
   * Generate code based on a prompt
   */
  async generateCode(request: CodeGenerationRequest): Promise<string> {
    console.log(`Generating ${request.language} code...`);
    console.log(`Prompt: ${request.prompt}`);

    // In a real implementation, this would call an LLM API
    // For now, we'll return a template
    const code = this.createCodeTemplate(request);

    console.log('✓ Code generated successfully');
    return code;
  }

  /**
   * Analyze code for issues and improvements
   */
  async analyzeCode(code: string, _language: string): Promise<CodeAnalysis> {
    console.log('Analyzing code...');

    // Simple analysis based on code structure
    const lines = code.split('\n').filter(line => line.trim().length > 0);
    const functions = (code.match(/function\s+\w+/g) || []).length;
    const classes = (code.match(/class\s+\w+/g) || []).length;

    const analysis: CodeAnalysis = {
      complexity: this.calculateComplexity(code),
      suggestions: this.generateSuggestions(code),
      issues: this.detectIssues(code),
      metrics: {
        linesOfCode: lines.length,
        functions,
        classes,
        dependencies: (code.match(/import\s+/g) || []).length
      }
    };

    console.log(`✓ Analysis complete. Found ${analysis.issues.length} issues`);
    return analysis;
  }

  /**
   * Execute an agent task
   */
  async executeTask(task: AgentTask): Promise<AgentResult> {
    console.log(`\nExecuting task: ${task.description}`);
    
    try {
      // Simulate task execution
      const result: AgentResult = {
        taskId: task.id,
        success: true,
        output: `Task ${task.type} completed successfully`,
        suggestions: [
          'Consider adding error handling',
          'Add unit tests for new functionality',
          'Document complex logic'
        ]
      };

      this.completedTasks.set(task.id, result);
      console.log(`✓ Task ${task.id} completed`);
      
      return result;
    } catch (error) {
      const result: AgentResult = {
        taskId: task.id,
        success: false,
        output: `Task failed: ${error}`
      };
      
      this.completedTasks.set(task.id, result);
      throw error;
    }
  }

  /**
   * Add task to queue
   */
  queueTask(task: AgentTask): void {
    this.taskQueue.push(task);
    // Sort by priority
    this.taskQueue.sort((a, b) => b.priority - a.priority);
  }

  /**
   * Process all queued tasks
   */
  async processQueue(): Promise<AgentResult[]> {
    console.log(`Processing ${this.taskQueue.length} queued tasks...`);
    
    const results: AgentResult[] = [];
    
    while (this.taskQueue.length > 0) {
      const task = this.taskQueue.shift();
      if (task) {
        const result = await this.executeTask(task);
        results.push(result);
      }
    }
    
    return results;
  }

  /**
   * Get task result
   */
  getTaskResult(taskId: string): AgentResult | undefined {
    return this.completedTasks.get(taskId);
  }

  // Private helper methods

  private createCodeTemplate(request: CodeGenerationRequest): string {
    const templates: Record<string, string> = {
      typescript: `// Auto-generated code
// ${request.prompt}

export class GeneratedComponent {
  constructor() {
    console.log('Component initialized');
  }

  async execute(): Promise<void> {
    // Implementation here
  }
}`,
      solidity: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// ${request.prompt}

contract GeneratedContract {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function execute() public {
        // Implementation here
    }
}`,
      javascript: `// Auto-generated code
// ${request.prompt}

class GeneratedComponent {
  constructor() {
    console.log('Component initialized');
  }

  async execute() {
    // Implementation here
  }
}

module.exports = GeneratedComponent;`
    };

    return templates[request.language] || `// Generated code for ${request.language}\n// ${request.prompt}`;
  }

  private calculateComplexity(code: string): number {
    // Simple cyclomatic complexity calculation
    const controlFlow = (code.match(/if|else|for|while|switch|case|\?/g) || []).length;
    return Math.min(10, Math.floor(controlFlow / 5) + 1);
  }

  private generateSuggestions(code: string): string[] {
    const suggestions: string[] = [];

    if (!code.includes('try')) {
      suggestions.push('Consider adding error handling with try-catch blocks');
    }

    if (code.split('\n').length > 100) {
      suggestions.push('Consider breaking down into smaller functions');
    }

    if (!code.includes('async') && code.includes('Promise')) {
      suggestions.push('Use async/await for better readability');
    }

    return suggestions;
  }

  private detectIssues(code: string): CodeIssue[] {
    const issues: CodeIssue[] = [];

    // Check for common issues
    if (code.includes('console.log')) {
      issues.push({
        severity: 'low',
        message: 'Remove console.log statements before production'
      });
    }

    if (code.includes('any')) {
      issues.push({
        severity: 'medium',
        message: 'Avoid using "any" type, use specific types instead'
      });
    }

    return issues;
  }
}
