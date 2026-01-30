import { ethers } from 'ethers';
import { CrossChainMessenger, MessageStatus } from '@eth-optimism/sdk';
import { OptimismConfig, BridgeTransaction, RollupStatus } from './types';

/**
 * OptimismRollup manages L2 rollup operations
 */
export class OptimismRollup {
  private config: OptimismConfig;
  private l1Provider: ethers.providers.JsonRpcProvider;
  private l2Provider: ethers.providers.JsonRpcProvider;
  private messenger?: CrossChainMessenger;

  constructor(config: OptimismConfig) {
    this.config = config;
    this.l1Provider = new ethers.providers.JsonRpcProvider(config.l1RpcUrl);
    this.l2Provider = new ethers.providers.JsonRpcProvider(config.l2RpcUrl);
  }

  /**
   * Initialize the rollup connection
   */
  async initialize(signer: ethers.Signer): Promise<void> {
    console.log('Initializing Optimism L2 Rollup...');

    try {
      this.messenger = new CrossChainMessenger({
        l1ChainId: this.config.l1ChainId,
        l2ChainId: this.config.l2ChainId,
        l1SignerOrProvider: signer.connect(this.l1Provider),
        l2SignerOrProvider: signer.connect(this.l2Provider),
      });

      console.log('✓ Optimism L2 Rollup initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Optimism L2 Rollup:', error);
      throw error;
    }
  }

  /**
   * Deposit ETH from L1 to L2
   */
  async depositETH(amount: string): Promise<BridgeTransaction> {
    if (!this.messenger) {
      throw new Error('Messenger not initialized');
    }

    console.log(`Depositing ${amount} ETH to L2...`);

    try {
      const tx = await this.messenger.depositETH(ethers.utils.parseEther(amount));
      const receipt = await tx.wait();

      console.log(`✓ Deposit initiated. L1 TX: ${receipt.transactionHash}`);

      // Wait for the message to be relayed to L2
      await this.messenger.waitForMessageStatus(receipt.transactionHash, MessageStatus.RELAYED);

      return {
        from: await this.messenger.l1Signer.getAddress(),
        to: await this.messenger.l2Signer.getAddress(),
        amount,
        l1TxHash: receipt.transactionHash
      };
    } catch (error) {
      console.error('Deposit failed:', error);
      throw error;
    }
  }

  /**
   * Withdraw ETH from L2 to L1
   */
  async withdrawETH(amount: string): Promise<BridgeTransaction> {
    if (!this.messenger) {
      throw new Error('Messenger not initialized');
    }

    console.log(`Withdrawing ${amount} ETH to L1...`);

    try {
      const tx = await this.messenger.withdrawETH(ethers.utils.parseEther(amount));
      const receipt = await tx.wait();

      console.log(`✓ Withdrawal initiated. L2 TX: ${receipt.transactionHash}`);

      // Wait for the message to be ready for relay
      await this.messenger.waitForMessageStatus(receipt.transactionHash, MessageStatus.READY_FOR_RELAY);

      // Finalize the withdrawal on L1
      const finalizeTx = await this.messenger.finalizeMessage(receipt.transactionHash);
      const finalizeReceipt = await finalizeTx.wait();

      console.log(`✓ Withdrawal finalized. L1 TX: ${finalizeReceipt.transactionHash}`);

      return {
        from: await this.messenger.l2Signer.getAddress(),
        to: await this.messenger.l1Signer.getAddress(),
        amount,
        l2TxHash: receipt.transactionHash,
        l1TxHash: finalizeReceipt.transactionHash
      };
    } catch (error) {
      console.error('Withdrawal failed:', error);
      throw error;
    }
  }

  /**
   * Get L2 rollup status
   */
  async getStatus(): Promise<RollupStatus> {
    try {
      const blockNumber = await this.l2Provider.getBlockNumber();
      const network = await this.l2Provider.getNetwork();

      return {
        isHealthy: true,
        lastBlock: blockNumber,
        syncStatus: 'synced',
        messageCount: 0 // Would need to query actual message count
      };
    } catch (error) {
      console.error('Failed to get rollup status:', error);
      return {
        isHealthy: false,
        lastBlock: 0,
        syncStatus: 'error',
        messageCount: 0
      };
    }
  }

  /**
   * Get L1 provider
   */
  getL1Provider(): ethers.providers.JsonRpcProvider {
    return this.l1Provider;
  }

  /**
   * Get L2 provider
   */
  getL2Provider(): ethers.providers.JsonRpcProvider {
    return this.l2Provider;
  }

  /**
   * Get messenger
   */
  getMessenger(): CrossChainMessenger | undefined {
    return this.messenger;
  }
}
