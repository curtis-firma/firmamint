import FirmamintL2 from '../index';

/**
 * Example deployment script
 */
async function deploy() {
  console.log('Starting Firmamint L2 deployment...\n');

  const firmamint = new FirmamintL2();

  try {
    // Initialize the system
    await firmamint.initialize();

    // Deploy all stages
    const success = await firmamint.deploy();

    if (success) {
      console.log('\n✅ Deployment completed successfully!');
      
      // Access components
      const rollup = firmamint.getRollup();
      const orchestrator = firmamint.getAgentOrchestrator();

      if (rollup) {
        console.log('\n🌉 L2 Rollup is ready for use');
        const status = await rollup.getStatus();
        console.log('Rollup Status:', status);
      }

      console.log('\n🤖 Agentic Programmers are active');
      const agentStatus = orchestrator.getAgentStatus();
      console.log('Active Agents:', Array.from(agentStatus.entries()));

      return 0;
    } else {
      console.error('\n❌ Deployment failed');
      return 1;
    }
  } catch (error) {
    console.error('\n❌ Deployment error:', error);
    return 1;
  }
}

// Execute deployment
deploy()
  .then(exitCode => process.exit(exitCode))
  .catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
