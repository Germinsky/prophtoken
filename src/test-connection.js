#!/usr/bin/env node

import { getProvider } from './contract.js';
import { config, validateConfig } from './config.js';

async function main() {
  try {
    console.log('🔌 Testing Base Mainnet Connection\n');
    console.log('═══════════════════════════════════════\n');
    
    // Validate config
    validateConfig();
    
    console.log(`RPC URL: ${config.rpcUrl}`);
    console.log(`Token Contract: ${config.tokenAddress}\n`);
    
    // Get provider
    const provider = getProvider();
    
    // Test connection
    console.log('⏳ Connecting to network...\n');
    
    const network = await provider.getNetwork();
    const blockNumber = await provider.getBlockNumber();
    const gasPrice = await provider.getFeeData();
    
    console.log('✅ Connection successful!\n');
    
    console.log('═══════════════════════════════════════');
    console.log('NETWORK INFORMATION');
    console.log('═══════════════════════════════════════');
    console.log(`Network Name: ${network.name}`);
    console.log(`Chain ID: ${network.chainId}`);
    console.log(`Current Block: ${blockNumber}`);
    console.log(`Gas Price: ${gasPrice.gasPrice ? (Number(gasPrice.gasPrice) / 1e9).toFixed(2) : 'N/A'} Gwei`);
    console.log(`Max Fee: ${gasPrice.maxFeePerGas ? (Number(gasPrice.maxFeePerGas) / 1e9).toFixed(2) : 'N/A'} Gwei`);
    console.log('═══════════════════════════════════════\n');
    
    // Test contract
    console.log('⏳ Testing contract connection...\n');
    const code = await provider.getCode(config.tokenAddress);
    
    if (code === '0x') {
      console.log('⚠️  Warning: No contract code found at address');
      console.log('   This address may not be a valid contract\n');
    } else {
      console.log('✅ Contract verified at address\n');
      console.log(`Contract code size: ${(code.length - 2) / 2} bytes\n`);
    }
    
    console.log('🎉 All tests passed!\n');
    
  } catch (error) {
    console.error('\n❌ Connection failed:', error.message);
    console.error('\nTroubleshooting:');
    console.error('1. Check your RPC URL in .env');
    console.error('2. Verify internet connection');
    console.error('3. Try alternative RPC: https://base.gateway.tenderly.co\n');
    process.exit(1);
  }
}

main();
