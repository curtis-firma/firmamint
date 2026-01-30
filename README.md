# Firmamint L2

Optimism Layer 2 Rollup with Stages Framework and Agentic Programmers

## Overview

Firmamint is a comprehensive L2 rollup infrastructure built on Optimism, featuring a sophisticated stages framework for deployment management and AI-powered agentic programmers for autonomous code generation and optimization.

## Features

### 🎯 Stages Framework
- **Modular Deployment**: Break down complex deployments into manageable stages
- **Automatic Validation**: Each stage validates prerequisites before execution
- **Rollback Support**: Failed stages can automatically rollback changes
- **Progress Tracking**: Monitor deployment progress in real-time

### 🌉 Optimism L2 Rollup
- **Full Optimism SDK Integration**: Native support for Optimism L2
- **Bridge Functionality**: Seamless ETH deposits and withdrawals between L1 and L2
- **Multi-Network Support**: Works with mainnet, testnet, and local networks
- **Health Monitoring**: Track rollup status and sync state

### 🤖 Agentic Programmers
- **AI-Powered Code Generation**: Generate TypeScript, Solidity, and JavaScript code
- **Automated Code Analysis**: Identify issues and suggest improvements
- **Multi-Agent Orchestration**: Coordinate multiple specialized agents
- **Task Queue Management**: Efficient parallel task execution

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Access to Ethereum L1 and Optimism L2 RPC endpoints

### Installation

```bash
# Clone the repository
git clone https://github.com/curtis-firma/firmamint.git
cd firmamint

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your configuration
```

### Configuration

Edit `.env` file with your settings:

```env
# Network Configuration
NETWORK=local

# Optimism L2 Configuration
L1_RPC_URL=http://localhost:8545
L2_RPC_URL=http://localhost:9545
L1_CHAIN_ID=31337
L2_CHAIN_ID=901

# Agentic Programmer Configuration
AGENT_MODEL=gpt-4
AGENT_TEMPERATURE=0.7
```

### Usage

#### Build the project
```bash
npm run build
```

#### Run the deployment
```bash
npm start
```

#### Development mode
```bash
npm run dev
```

## Architecture

### Stages Framework

The stages framework provides a structured approach to deployment:

1. **Initialization Stage**: Environment setup and validation
2. **Rollup Deployment Stage**: Deploy L2 rollup infrastructure
3. **Agent Setup Stage**: Configure agentic programmers
4. **Verification Stage**: Validate all components

Each stage:
- Validates prerequisites before execution
- Executes the main deployment logic
- Provides rollback capability on failure
- Reports detailed progress and results

### Optimism L2 Integration

```typescript
import { OptimismRollup } from './optimism/OptimismRollup';

const rollup = new OptimismRollup(config);
await rollup.initialize(signer);

// Deposit ETH to L2
await rollup.depositETH('1.0');

// Withdraw ETH to L1
await rollup.withdrawETH('0.5');

// Check status
const status = await rollup.getStatus();
```

### Agentic Programmers

```typescript
import { AgenticProgrammer } from './agents/AgenticProgrammer';

const agent = new AgenticProgrammer({
  name: 'CodeGenerator',
  capabilities: ['code-generation', 'typescript'],
  model: 'gpt-4'
});

// Generate code
const code = await agent.generateCode({
  prompt: 'Create a smart contract for token staking',
  language: 'solidity'
});

// Analyze code
const analysis = await agent.analyzeCode(code, 'solidity');
```

### Agent Orchestration

```typescript
import { AgentOrchestrator } from './agents/AgentOrchestrator';

const orchestrator = new AgentOrchestrator();
orchestrator.registerAgent('generator', generatorAgent);
orchestrator.registerAgent('analyzer', analyzerAgent);

// Execute tasks in parallel
const results = await orchestrator.executeTasks([
  { id: '1', type: 'generate', description: 'Generate contract' },
  { id: '2', type: 'analyze', description: 'Analyze code' }
]);
```

## Project Structure

```
firmamint/
├── src/
│   ├── agents/              # Agentic programmer implementation
│   │   ├── AgenticProgrammer.ts
│   │   ├── AgentOrchestrator.ts
│   │   └── types.ts
│   ├── config/              # Configuration management
│   │   └── index.ts
│   ├── optimism/            # Optimism L2 rollup
│   │   ├── OptimismRollup.ts
│   │   └── types.ts
│   ├── stages/              # Stages framework
│   │   ├── StageManager.ts
│   │   ├── implementations.ts
│   │   └── types.ts
│   └── index.ts             # Main entry point
├── dist/                    # Compiled output
├── package.json
├── tsconfig.json
└── README.md
```

## Development

### Building

```bash
npm run build
```

### Linting

```bash
npm run lint
```

### Testing

```bash
npm test
```

## Deployment Stages

### Stage 1: Initialization
- Validates environment configuration
- Sets up necessary directories
- Checks dependencies

### Stage 2: Rollup Deployment
- Deploys L2 rollup contracts
- Configures bridge contracts
- Sets up cross-chain messaging

### Stage 3: Agent Setup
- Initializes agentic programmers
- Configures AI models
- Sets up orchestration

### Stage 4: Verification
- Validates L2 rollup status
- Tests bridge functionality
- Runs health checks

## Network Support

### Local Development
- L1: Local Ethereum node (port 8545)
- L2: Local Optimism node (port 9545)

### Testnet
- Goerli testnet
- Sepolia testnet

### Mainnet
- Ethereum mainnet
- Optimism mainnet

## Security Considerations

- Never commit private keys to version control
- Use environment variables for sensitive configuration
- Validate all inputs before processing
- Implement proper error handling
- Regular security audits recommended

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT

## Support

For issues and questions:
- GitHub Issues: https://github.com/curtis-firma/firmamint/issues
- Documentation: See this README

## Roadmap

- [ ] Enhanced security features
- [ ] Additional network support
- [ ] Advanced agent capabilities
- [ ] Monitoring and analytics dashboard
- [ ] Automated testing suite
- [ ] Performance optimizations

## Acknowledgments

- Optimism team for the L2 infrastructure
- Ethereum community
- Open source contributors
