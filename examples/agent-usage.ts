import { AgenticProgrammer } from '../src/agents/AgenticProgrammer';
import { AgentTask } from '../src/agents/types';

/**
 * Example: Using agentic programmers for code generation
 */
async function main() {
  console.log('=== Agentic Programmer Example ===\n');

  // Create an agentic programmer
  const agent = new AgenticProgrammer({
    name: 'SmartContractGenerator',
    capabilities: ['solidity', 'code-generation', 'security-audit'],
    model: 'gpt-4',
    temperature: 0.7
  });

  // Example 1: Generate Solidity code
  console.log('1. Generating Solidity smart contract...');
  const solidityCode = await agent.generateCode({
    prompt: 'Create an ERC20 token contract with minting capability',
    language: 'solidity',
    framework: 'OpenZeppelin'
  });
  console.log('\nGenerated Solidity Code:');
  console.log(solidityCode);

  // Example 2: Generate TypeScript code
  console.log('\n\n2. Generating TypeScript code...');
  const typescriptCode = await agent.generateCode({
    prompt: 'Create a class for interacting with ERC20 tokens using ethers.js',
    language: 'typescript',
    framework: 'ethers'
  });
  console.log('\nGenerated TypeScript Code:');
  console.log(typescriptCode);

  // Example 3: Analyze code
  console.log('\n\n3. Analyzing generated code...');
  const analysis = await agent.analyzeCode(solidityCode, 'solidity');
  console.log('\nCode Analysis:');
  console.log('- Complexity:', analysis.complexity);
  console.log('- Lines of Code:', analysis.metrics.linesOfCode);
  console.log('- Functions:', analysis.metrics.functions);
  console.log('- Suggestions:');
  analysis.suggestions.forEach(s => console.log('  *', s));
  console.log('- Issues:');
  analysis.issues.forEach(i => console.log(`  * [${i.severity}] ${i.message}`));

  // Example 4: Execute tasks
  console.log('\n\n4. Executing agent tasks...');
  const task: AgentTask = {
    id: 'task-1',
    type: 'optimize',
    description: 'Optimize smart contract for gas efficiency',
    priority: 1
  };

  const result = await agent.executeTask(task);
  console.log('\nTask Result:');
  console.log('- Success:', result.success);
  console.log('- Output:', result.output);
  if (result.suggestions) {
    console.log('- Suggestions:');
    result.suggestions.forEach(s => console.log('  *', s));
  }

  console.log('\n=== Example Complete ===');
}

main().catch(console.error);
