# Firmamint L2 - Comprehensive Usage Guide

## Table of Contents
1. [Installation](#installation)
2. [Quick Start](#quick-start)
3. [Configuration](#configuration)
4. [Core Components](#core-components)
5. [Advanced Usage](#advanced-usage)
6. [API Reference](#api-reference)
7. [Troubleshooting](#troubleshooting)

## Installation

### System Requirements
- Node.js 18.x or higher
- npm 8.x or higher
- TypeScript 5.x

### Install Dependencies

```bash
npm install
```

### Build the Project

```bash
npm run build
```

## Quick Start

### 1. Basic Setup

Copy the example environment file:
```bash
cp .env.example .env
```

### 2. Configure Your Environment

Edit `.env` with your RPC endpoints:
```env
L1_RPC_URL=https://your-l1-rpc-endpoint
L2_RPC_URL=https://your-l2-rpc-endpoint
```

### 3. Run the Deployment

```bash
npm start
```

## Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `NETWORK` | Network name (local, goerli, sepolia, mainnet) | `local` | No |
| `L1_RPC_URL` | Ethereum L1 RPC URL | `http://localhost:8545` | Yes |
| `L2_RPC_URL` | Optimism L2 RPC URL | `http://localhost:9545` | Yes |
| `L1_CHAIN_ID` | L1 Chain ID | `31337` | No |
| `L2_CHAIN_ID` | L2 Chain ID | `901` | No |
| `PRIVATE_KEY` | Private key for signing transactions | - | For bridge operations |
| `AGENT_MODEL` | AI model for agentic programmers | `gpt-4` | No |
| `AGENT_TEMPERATURE` | AI temperature setting | `0.7` | No |

### Network Configurations

#### Local Development
```env
NETWORK=local
L1_RPC_URL=http://localhost:8545
L2_RPC_URL=http://localhost:9545
L1_CHAIN_ID=31337
L2_CHAIN_ID=901
```

#### Optimism Sepolia Testnet
```env
NETWORK=sepolia
L1_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
L2_RPC_URL=https://sepolia.optimism.io
L1_CHAIN_ID=11155111
L2_CHAIN_ID=11155420
```

#### Optimism Mainnet
```env
NETWORK=mainnet
L1_RPC_URL=https://mainnet.infura.io/v3/YOUR_KEY
L2_RPC_URL=https://mainnet.optimism.io
L1_CHAIN_ID=1
L2_CHAIN_ID=10
```

## Core Components

### 1. Stages Framework

The stages framework breaks down complex deployments into manageable phases:

#### Creating a Custom Stage

```typescript
import { Stage, StageResult } from 'firmamint';

class MyCustomStage implements Stage {
  name = 'MyCustomStage';
  description = 'My custom deployment stage';
  prerequisites = ['Initialization']; // Stages that must run first

  async execute(): Promise<StageResult> {
    // Your deployment logic here
    return {
      success: true,
      message: 'Stage completed',
      data: { /* any data to pass to next stages */ }
    };
  }

  async validate(): Promise<boolean> {
    // Validation logic before execution
    return true;
  }

  async rollback(): Promise<void> {
    // Cleanup logic if stage fails
    console.log('Rolling back...');
  }
}
```

#### Using the Stage Manager

```typescript
import { StageManager } from 'firmamint';

const manager = new StageManager();

// Register stages
manager.registerStage(new InitializationStage());
manager.registerStage(new MyCustomStage());

// Execute all stages
await manager.executeAll();

// Or execute specific stage
await manager.executeStage('MyCustomStage');

// Get stage data
const data = manager.getStageData('MyCustomStage');
```

### 2. Optimism L2 Rollup

#### Basic Usage

```typescript
import { OptimismRollup } from 'firmamint';
import { ethers } from 'ethers';

const config = {
  l1RpcUrl: 'https://sepolia.infura.io/v3/YOUR_KEY',
  l2RpcUrl: 'https://sepolia.optimism.io',
  l1ChainId: 11155111,
  l2ChainId: 11155420
};

const rollup = new OptimismRollup(config);

// Initialize with a signer
const wallet = new ethers.Wallet(privateKey);
await rollup.initialize(wallet);

// Check status
const status = await rollup.getStatus();
console.log('Rollup status:', status);
```

#### Bridge Operations

```typescript
// Deposit ETH from L1 to L2
const depositTx = await rollup.depositETH('1.0'); // 1 ETH
console.log('Deposit TX:', depositTx.l1TxHash);

// Withdraw ETH from L2 to L1
const withdrawTx = await rollup.withdrawETH('0.5'); // 0.5 ETH
console.log('Withdrawal L2 TX:', withdrawTx.l2TxHash);
console.log('Withdrawal L1 TX:', withdrawTx.l1TxHash);
```

### 3. Agentic Programmers

#### Code Generation

```typescript
import { AgenticProgrammer } from 'firmamint';

const agent = new AgenticProgrammer({
  name: 'SmartContractGen',
  capabilities: ['solidity', 'code-generation'],
  model: 'gpt-4',
  temperature: 0.7
});

// Generate Solidity contract
const solidityCode = await agent.generateCode({
  prompt: 'Create an ERC20 token with burn capability',
  language: 'solidity',
  framework: 'OpenZeppelin'
});

console.log(solidityCode);
```

#### Code Analysis

```typescript
const analysis = await agent.analyzeCode(code, 'solidity');

console.log('Complexity:', analysis.complexity);
console.log('Issues:', analysis.issues);
console.log('Suggestions:', analysis.suggestions);
console.log('Metrics:', analysis.metrics);
```

#### Task Execution

```typescript
const task = {
  id: 'task-1',
  type: 'optimize',
  description: 'Optimize contract for gas efficiency',
  priority: 1
};

const result = await agent.executeTask(task);
console.log('Success:', result.success);
console.log('Output:', result.output);
```

### 4. Agent Orchestration

```typescript
import { AgentOrchestrator } from 'firmamint';

const orchestrator = new AgentOrchestrator();

// Register multiple agents
orchestrator.registerAgent('generator', generatorAgent);
orchestrator.registerAgent('analyzer', analyzerAgent);
orchestrator.registerAgent('reviewer', reviewerAgent);

// Activate agents
orchestrator.activateAgent('generator');
orchestrator.activateAgent('analyzer');

// Distribute tasks
const tasks = [
  { id: '1', type: 'generate', description: 'Generate contract', priority: 1 },
  { id: '2', type: 'analyze', description: 'Analyze code', priority: 2 }
];

const results = await orchestrator.executeTasks(tasks);
```

## Advanced Usage

### Complete Integration Example

```typescript
import FirmamintL2 from 'firmamint';
import { ethers } from 'ethers';

async function deployAndBridge() {
  // 1. Initialize Firmamint
  const firmamint = new FirmamintL2();
  await firmamint.initialize();
  
  // 2. Deploy all stages
  await firmamint.deploy();
  
  // 3. Use the rollup
  const rollup = firmamint.getRollup();
  if (rollup) {
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!);
    await rollup.initialize(wallet);
    
    // Bridge operations
    await rollup.depositETH('1.0');
  }
  
  // 4. Use agents for code generation
  const orchestrator = firmamint.getAgentOrchestrator();
  const agent = orchestrator.getAgents().get('generator');
  
  if (agent) {
    const code = await agent.generateCode({
      prompt: 'Create a simple storage contract',
      language: 'solidity'
    });
    
    const analysis = await agent.analyzeCode(code, 'solidity');
    console.log('Generated and analyzed code:', analysis);
  }
}
```

### Custom Stage Pipeline

```typescript
import { StageManager } from 'firmamint';

// Create a custom deployment pipeline
const manager = new StageManager();

// Add stages in order
manager.registerStage(new EnvironmentSetupStage());
manager.registerStage(new ContractCompilationStage());
manager.registerStage(new ContractDeploymentStage());
manager.registerStage(new VerificationStage());
manager.registerStage(new IntegrationTestStage());

// Execute with error handling
try {
  const success = await manager.executeAll();
  if (success) {
    console.log('Deployment successful!');
  }
} catch (error) {
  console.error('Deployment failed:', error);
  
  // Check which stages failed
  const context = manager.getContext();
  console.log('Failed stages:', context.failedStages);
}
```

## API Reference

### StageManager

- `registerStage(stage: Stage): void` - Register a deployment stage
- `executeAll(): Promise<boolean>` - Execute all stages in order
- `executeStage(stageName: string): Promise<boolean>` - Execute specific stage
- `getContext(): StageContext` - Get execution context
- `getStageStatus(stageName: string): StageStatus` - Get stage status
- `getStageData(stageName: string): any` - Get stage output data

### OptimismRollup

- `initialize(signer: ethers.Signer): Promise<void>` - Initialize rollup
- `depositETH(amount: string): Promise<BridgeTransaction>` - Deposit to L2
- `withdrawETH(amount: string): Promise<BridgeTransaction>` - Withdraw to L1
- `getStatus(): Promise<RollupStatus>` - Get rollup status
- `getL1Provider(): JsonRpcProvider` - Get L1 provider
- `getL2Provider(): JsonRpcProvider` - Get L2 provider

### AgenticProgrammer

- `generateCode(request: CodeGenerationRequest): Promise<string>` - Generate code
- `analyzeCode(code: string, language: string): Promise<CodeAnalysis>` - Analyze code
- `executeTask(task: AgentTask): Promise<AgentResult>` - Execute task
- `queueTask(task: AgentTask): void` - Add task to queue
- `processQueue(): Promise<AgentResult[]>` - Process all queued tasks

### AgentOrchestrator

- `registerAgent(name: string, agent: AgenticProgrammer): void` - Register agent
- `activateAgent(name: string): void` - Activate agent
- `deactivateAgent(name: string): void` - Deactivate agent
- `distributeTask(task: AgentTask): Promise<AgentResult>` - Distribute task
- `executeTasks(tasks: AgentTask[]): Promise<AgentResult[]>` - Execute multiple tasks

## Troubleshooting

### Common Issues

#### RPC Connection Errors
```
Error: could not detect network
```
**Solution**: Verify your RPC URLs are correct and accessible.

#### Missing Private Key
```
Error: Messenger not initialized
```
**Solution**: Set `PRIVATE_KEY` in your `.env` file for bridge operations.

#### Build Errors
```
Error: Cannot find module
```
**Solution**: Run `npm install` and `npm run build` again.

### Debug Mode

Enable verbose logging:
```typescript
process.env.DEBUG = 'firmamint:*';
```

### Getting Help

- Check the [GitHub Issues](https://github.com/curtis-firma/firmamint/issues)
- Review the examples in the `examples/` directory
- Read the comprehensive README.md

## Best Practices

1. **Always validate configuration** before deployment
2. **Test on testnets** before mainnet deployment
3. **Use appropriate gas limits** for bridge operations
4. **Monitor rollup health** regularly
5. **Keep private keys secure** - never commit to version control
6. **Use error handling** in production code
7. **Implement retry logic** for network operations

## Performance Tips

- Use parallel task execution with `AgentOrchestrator`
- Cache provider connections when possible
- Batch similar operations together
- Monitor gas prices before bridge operations
- Use appropriate timeouts for long-running operations

## Security Considerations

- Never expose private keys
- Validate all user inputs
- Use environment variables for sensitive data
- Implement proper access controls
- Regular security audits recommended
- Keep dependencies updated

## License

MIT - See LICENSE file for details
