import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Application configuration
 */
export const config = {
  // Network configuration
  network: process.env.NETWORK || 'local',
  
  // Optimism L2 configuration
  optimism: {
    l1RpcUrl: process.env.L1_RPC_URL || 'http://localhost:8545',
    l2RpcUrl: process.env.L2_RPC_URL || 'http://localhost:9545',
    l1ChainId: parseInt(process.env.L1_CHAIN_ID || '31337'),
    l2ChainId: parseInt(process.env.L2_CHAIN_ID || '901'),
    privateKey: process.env.PRIVATE_KEY || ''
  },

  // Agent configuration
  agents: {
    defaultModel: process.env.AGENT_MODEL || 'gpt-4',
    temperature: parseFloat(process.env.AGENT_TEMPERATURE || '0.7'),
    maxTokens: parseInt(process.env.AGENT_MAX_TOKENS || '2000'),
    maxConcurrent: parseInt(process.env.AGENT_MAX_CONCURRENT || '3')
  },

  // Stage configuration
  stages: {
    retryAttempts: parseInt(process.env.STAGE_RETRY_ATTEMPTS || '3'),
    timeout: parseInt(process.env.STAGE_TIMEOUT || '300000') // 5 minutes
  }
};

/**
 * Validate configuration
 */
export function validateConfig(): boolean {
  const required = ['L1_RPC_URL', 'L2_RPC_URL'];
  const missing = required.filter(key => !process.env[key] && key !== 'PRIVATE_KEY');

  if (missing.length > 0) {
    console.warn(`Warning: Missing environment variables: ${missing.join(', ')}`);
    console.warn('Using default values for local development');
  }

  return true;
}
