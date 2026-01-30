/**
 * Stage represents a phase in the deployment/operation lifecycle
 */
export interface Stage {
  name: string;
  description: string;
  prerequisites: string[];
  execute(): Promise<StageResult>;
  validate(): Promise<boolean>;
  rollback?(): Promise<void>;
}

/**
 * Result of stage execution
 */
export interface StageResult {
  success: boolean;
  message: string;
  data?: unknown;
  errors?: string[];
}

/**
 * Stage status tracking
 */
export enum StageStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  ROLLED_BACK = 'rolled_back'
}

/**
 * Stage execution context
 */
export interface StageContext {
  currentStage: string;
  completedStages: string[];
  failedStages: string[];
  stageData: Map<string, unknown>;
}
