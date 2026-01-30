/**
 * Optimism L2 configuration
 */
export interface OptimismConfig {
  l1RpcUrl: string;
  l2RpcUrl: string;
  l1ChainId: number;
  l2ChainId: number;
  addressManager?: string;
  l1CrossDomainMessenger?: string;
  l1StandardBridge?: string;
  stateCommitmentChain?: string;
  canonicalTransactionChain?: string;
  bondManager?: string;
}

/**
 * Default configurations for different networks
 */
export const OPTIMISM_NETWORKS = {
  mainnet: {
    l1ChainId: 1,
    l2ChainId: 10,
    l2RpcUrl: 'https://mainnet.optimism.io'
  },
  goerli: {
    l1ChainId: 5,
    l2ChainId: 420,
    l2RpcUrl: 'https://goerli.optimism.io'
  },
  sepolia: {
    l1ChainId: 11155111,
    l2ChainId: 11155420,
    l2RpcUrl: 'https://sepolia.optimism.io'
  },
  local: {
    l1ChainId: 31337,
    l2ChainId: 901,
    l1RpcUrl: 'http://localhost:8545',
    l2RpcUrl: 'http://localhost:9545'
  }
};

/**
 * Bridge transaction details
 */
export interface BridgeTransaction {
  from: string;
  to: string;
  amount: string;
  token?: string;
  l1TxHash?: string;
  l2TxHash?: string;
}

/**
 * Rollup status
 */
export interface RollupStatus {
  isHealthy: boolean;
  lastBlock: number;
  syncStatus: string;
  messageCount: number;
}
