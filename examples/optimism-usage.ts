import { ethers } from 'ethers';
import { OptimismRollup } from '../src/optimism/OptimismRollup';
import { OPTIMISM_NETWORKS } from '../src/optimism/types';

/**
 * Example: Using Optimism L2 rollup
 */
async function main() {
  console.log('=== Optimism L2 Rollup Example ===\n');

  // For this example, we'll use local network configuration
  const config = {
    ...OPTIMISM_NETWORKS.local,
    l1RpcUrl: process.env.L1_RPC_URL || 'http://localhost:8545',
    l2RpcUrl: process.env.L2_RPC_URL || 'http://localhost:9545'
  };

  console.log('Configuration:');
  console.log('- L1 Chain ID:', config.l1ChainId);
  console.log('- L2 Chain ID:', config.l2ChainId);
  console.log('- L1 RPC:', config.l1RpcUrl);
  console.log('- L2 RPC:', config.l2RpcUrl);

  const rollup = new OptimismRollup(config);

  // NOTE: You would need a real private key for actual operations
  // This is just for demonstration
  const privateKey = process.env.PRIVATE_KEY;

  if (!privateKey) {
    console.log('\n⚠️  PRIVATE_KEY not set. Skipping interactive examples.');
    console.log('Set PRIVATE_KEY in .env to run deposit/withdrawal examples.');
  } else {
    console.log('\n1. Initializing rollup with signer...');
    const wallet = new ethers.Wallet(privateKey);
    await rollup.initialize(wallet);
    console.log('✓ Rollup initialized');

    // Example 2: Get rollup status
    console.log('\n2. Checking rollup status...');
    const status = await rollup.getStatus();
    console.log('Status:', status);

    // Example 3: Deposit (commented out for safety)
    /*
    console.log('\n3. Depositing ETH to L2...');
    const depositTx = await rollup.depositETH('0.001');
    console.log('Deposit Transaction:', depositTx);
    */

    // Example 4: Withdraw (commented out for safety)
    /*
    console.log('\n4. Withdrawing ETH to L1...');
    const withdrawTx = await rollup.withdrawETH('0.0005');
    console.log('Withdraw Transaction:', withdrawTx);
    */
  }

  // Example: Access providers
  console.log('\n3. Accessing providers...');
  const l1Provider = rollup.getL1Provider();
  const l2Provider = rollup.getL2Provider();

  try {
    const l1BlockNumber = await l1Provider.getBlockNumber();
    console.log('L1 Block Number:', l1BlockNumber);
  } catch (error) {
    console.log('L1 Provider not available (local node may not be running)');
  }

  try {
    const l2BlockNumber = await l2Provider.getBlockNumber();
    console.log('L2 Block Number:', l2BlockNumber);
  } catch (error) {
    console.log('L2 Provider not available (local node may not be running)');
  }

  console.log('\n=== Example Complete ===');
  console.log('\n💡 Tip: Set up local Ethereum and Optimism nodes to test bridge functionality');
}

main().catch(console.error);
