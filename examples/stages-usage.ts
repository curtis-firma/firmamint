import { StageManager } from '../src/stages/StageManager';
import { Stage, StageResult } from '../src/stages/types';

/**
 * Example custom stage
 */
class CustomStage implements Stage {
  name = 'CustomStage';
  description = 'Example custom deployment stage';
  prerequisites: string[] = [];

  async execute(): Promise<StageResult> {
    console.log('Executing custom logic...');
    // Add your custom deployment logic here
    return {
      success: true,
      message: 'Custom stage completed',
      data: { customKey: 'customValue' }
    };
  }

  async validate(): Promise<boolean> {
    // Add validation logic
    return true;
  }

  async rollback(): Promise<void> {
    console.log('Rolling back custom stage...');
  }
}

/**
 * Example: Using the stages framework
 */
async function main() {
  console.log('=== Stages Framework Example ===\n');

  const manager = new StageManager();

  // Register custom stages
  manager.registerStage(new CustomStage());

  // Execute all stages
  console.log('Starting stage execution...\n');
  const success = await manager.executeAll();

  // Check results
  console.log('\n--- Execution Results ---');
  console.log('Success:', success);

  const context = manager.getContext();
  console.log('\nCompleted Stages:', context.completedStages);
  console.log('Failed Stages:', context.failedStages);

  // Get stage data
  const customData = manager.getStageData('CustomStage');
  console.log('\nCustom Stage Data:', customData);

  // Get all statuses
  const statuses = manager.getAllStatuses();
  console.log('\nAll Stage Statuses:');
  statuses.forEach((status, name) => {
    console.log(`  ${name}: ${status}`);
  });

  console.log('\n=== Example Complete ===');
}

main().catch(console.error);
