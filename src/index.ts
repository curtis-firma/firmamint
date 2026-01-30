import { StageManager } from './stages/StageManager';
import { InitializationStage, RollupDeploymentStage, AgentSetupStage, VerificationStage } from './stages/implementations';
import { AgenticProgrammer } from './agents/AgenticProgrammer';
import { AgentOrchestrator } from './agents/AgentOrchestrator';
import { OptimismRollup } from './optimism/OptimismRollup';
import { config, validateConfig } from './config';

/**
 * Main application class
 */
export class FirmamintL2 {
  private stageManager: StageManager;
  private agentOrchestrator: AgentOrchestrator;
  private rollup?: OptimismRollup;

  constructor() {
    this.stageManager = new StageManager();
    this.agentOrchestrator = new AgentOrchestrator();
  }

  /**
   * Initialize the L2 rollup system
   */
  async initialize(): Promise<void> {
    console.log('='.repeat(60));
    console.log('Firmamint L2 - Optimism Rollup with Stages & Agentic Programmers');
    console.log('='.repeat(60));
    console.log();

    // Validate configuration
    validateConfig();

    // Register stages
    console.log('Registering stages...');
    this.stageManager.registerStage(new InitializationStage());
    this.stageManager.registerStage(new RollupDeploymentStage(config.optimism));
    this.stageManager.registerStage(new AgentSetupStage());
    this.stageManager.registerStage(new VerificationStage());
    console.log('✓ All stages registered\n');

    // Setup agentic programmers
    console.log('Setting up agentic programmers...');
    const codeGenAgent = new AgenticProgrammer({
      name: 'CodeGenerator',
      capabilities: ['code-generation', 'typescript', 'solidity'],
      model: config.agents.defaultModel,
      temperature: config.agents.temperature
    });

    const analyzerAgent = new AgenticProgrammer({
      name: 'CodeAnalyzer',
      capabilities: ['code-analysis', 'optimization'],
      model: config.agents.defaultModel,
      temperature: 0.3 // Lower temperature for analysis
    });

    const reviewerAgent = new AgenticProgrammer({
      name: 'CodeReviewer',
      capabilities: ['code-review', 'security-audit'],
      model: config.agents.defaultModel,
      temperature: 0.5
    });

    this.agentOrchestrator.registerAgent('generator', codeGenAgent);
    this.agentOrchestrator.registerAgent('analyzer', analyzerAgent);
    this.agentOrchestrator.registerAgent('reviewer', reviewerAgent);

    this.agentOrchestrator.activateAgent('generator');
    this.agentOrchestrator.activateAgent('analyzer');
    this.agentOrchestrator.activateAgent('reviewer');
    console.log('✓ Agentic programmers ready\n');
  }

  /**
   * Deploy the L2 rollup
   */
  async deploy(): Promise<boolean> {
    console.log('\n' + '='.repeat(60));
    console.log('Starting Deployment Process');
    console.log('='.repeat(60) + '\n');

    const success = await this.stageManager.executeAll();

    if (success) {
      // Get rollup from stage data
      const rollupData = this.stageManager.getStageData('RollupDeployment') as { rollup?: OptimismRollup };
      if (rollupData && rollupData.rollup) {
        this.rollup = rollupData.rollup;
      }

      console.log('\n' + '='.repeat(60));
      console.log('Deployment Complete!');
      console.log('='.repeat(60));
      this.printSummary();
    } else {
      console.log('\n' + '='.repeat(60));
      console.log('Deployment Failed');
      console.log('='.repeat(60));
      this.printFailures();
    }

    return success;
  }

  /**
   * Get the Optimism rollup instance
   */
  getRollup(): OptimismRollup | undefined {
    return this.rollup;
  }

  /**
   * Get the agent orchestrator
   */
  getAgentOrchestrator(): AgentOrchestrator {
    return this.agentOrchestrator;
  }

  /**
   * Get the stage manager
   */
  getStageManager(): StageManager {
    return this.stageManager;
  }

  /**
   * Print deployment summary
   */
  private printSummary(): void {
    console.log('\n📊 Deployment Summary:');
    console.log('─'.repeat(60));
    
    const statuses = this.stageManager.getAllStatuses();
    statuses.forEach((status, name) => {
      console.log(`  ${name}: ${status}`);
    });

    console.log('\n🤖 Active Agents:');
    console.log('─'.repeat(60));
    const agentStatuses = this.agentOrchestrator.getAgentStatus();
    agentStatuses.forEach((isActive, name) => {
      console.log(`  ${name}: ${isActive ? '✓ Active' : '○ Inactive'}`);
    });

    console.log('\n🌐 Network Configuration:');
    console.log('─'.repeat(60));
    console.log(`  Network: ${config.network}`);
    console.log(`  L1 Chain ID: ${config.optimism.l1ChainId}`);
    console.log(`  L2 Chain ID: ${config.optimism.l2ChainId}`);
    console.log();
  }

  /**
   * Print failure information
   */
  private printFailures(): void {
    const context = this.stageManager.getContext();
    
    if (context.failedStages.length > 0) {
      console.log('\n❌ Failed Stages:');
      console.log('─'.repeat(60));
      context.failedStages.forEach(stage => {
        console.log(`  - ${stage}`);
      });
    }
    console.log();
  }
}

/**
 * Main entry point
 */
async function main() {
  const firmamint = new FirmamintL2();

  try {
    await firmamint.initialize();
    const success = await firmamint.deploy();
    
    if (!success) {
      process.exit(1);
    }
  } catch (error) {
    console.error('\n❌ Fatal Error:', error);
    process.exit(1);
  }
}

// Run if this is the main module
if (require.main === module) {
  main().catch(error => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });
}

export default FirmamintL2;
