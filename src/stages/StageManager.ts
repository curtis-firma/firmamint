import { Stage, StageResult, StageStatus, StageContext } from './types';

/**
 * StageManager orchestrates the execution of stages in a defined order
 */
export class StageManager {
  private stages: Map<string, Stage>;
  private context: StageContext;
  private statusMap: Map<string, StageStatus>;

  constructor() {
    this.stages = new Map();
    this.statusMap = new Map();
    this.context = {
      currentStage: '',
      completedStages: [],
      failedStages: [],
      stageData: new Map()
    };
  }

  /**
   * Register a stage
   */
  registerStage(stage: Stage): void {
    this.stages.set(stage.name, stage);
    this.statusMap.set(stage.name, StageStatus.PENDING);
  }

  /**
   * Execute all stages in order
   */
  async executeAll(): Promise<boolean> {
    console.log('Starting stage execution...');
    
    for (const [name, stage] of this.stages) {
      const success = await this.executeStage(name);
      if (!success) {
        console.error(`Stage ${name} failed. Stopping execution.`);
        return false;
      }
    }

    console.log('All stages completed successfully!');
    return true;
  }

  /**
   * Execute a specific stage
   */
  async executeStage(stageName: string): Promise<boolean> {
    const stage = this.stages.get(stageName);
    if (!stage) {
      console.error(`Stage ${stageName} not found`);
      return false;
    }

    // Check prerequisites
    for (const prereq of stage.prerequisites) {
      if (!this.context.completedStages.includes(prereq)) {
        console.error(`Prerequisite ${prereq} not completed for stage ${stageName}`);
        return false;
      }
    }

    this.context.currentStage = stageName;
    this.statusMap.set(stageName, StageStatus.RUNNING);

    console.log(`\n=== Executing Stage: ${stage.name} ===`);
    console.log(`Description: ${stage.description}`);

    try {
      // Validate before execution
      const isValid = await stage.validate();
      if (!isValid) {
        throw new Error('Stage validation failed');
      }

      // Execute stage
      const result: StageResult = await stage.execute();

      if (result.success) {
        this.statusMap.set(stageName, StageStatus.COMPLETED);
        this.context.completedStages.push(stageName);
        if (result.data) {
          this.context.stageData.set(stageName, result.data);
        }
        console.log(`✓ Stage ${stageName} completed: ${result.message}`);
        return true;
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      this.statusMap.set(stageName, StageStatus.FAILED);
      this.context.failedStages.push(stageName);
      console.error(`✗ Stage ${stageName} failed:`, error);

      // Attempt rollback if available
      if (stage.rollback) {
        console.log(`Attempting rollback for stage ${stageName}...`);
        try {
          await stage.rollback();
          this.statusMap.set(stageName, StageStatus.ROLLED_BACK);
          console.log(`Rollback completed for stage ${stageName}`);
        } catch (rollbackError) {
          console.error(`Rollback failed for stage ${stageName}:`, rollbackError);
        }
      }

      return false;
    }
  }

  /**
   * Get current context
   */
  getContext(): StageContext {
    return this.context;
  }

  /**
   * Get stage status
   */
  getStageStatus(stageName: string): StageStatus | undefined {
    return this.statusMap.get(stageName);
  }

  /**
   * Get data from a completed stage
   */
  getStageData(stageName: string): any {
    return this.context.stageData.get(stageName);
  }

  /**
   * Get all stage statuses
   */
  getAllStatuses(): Map<string, StageStatus> {
    return this.statusMap;
  }
}
