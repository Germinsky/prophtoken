#!/usr/bin/env node

import { getBalance, getTokenInfo } from './contract.js';
import { config, validateConfig } from './config.js';
import { formatTokenAmount, formatNumber, formatAddress } from './utils.js';

async function main() {
  try {
    console.log('🔍 PROPH Token Balance Checker\n');
    console.log('═══════════════════════════════════════\n');
    
    // Validate config
    validateConfig();
    
    // Get address from args or config
    const address = process.argv[2] || config.userAddress;
    
    if (!address) {
      console.error('❌ Error: No address provided');
      console.log('\nUsage: npm run check-balance [ADDRESS]');
      console.log('Or set USER_ADDRESS in .env file\n');
      process.exit(1);
    }
    
    console.log(`📊 Checking balance for: ${formatAddress(address)}`);
    console.log(`   Full address: ${address}\n`);
    
    // Get token info
    console.log('⏳ Fetching token information...\n');
    const tokenInfo = await getTokenInfo();
    
    console.log(`Token: ${tokenInfo.name} (${tokenInfo.symbol})`);
    console.log(`Decimals: ${tokenInfo.decimals}`);
    console.log(`Contract: ${config.tokenAddress}\n`);
    
    // Get balance
    console.log('⏳ Fetching balance...\n');
    const balance = await getBalance(address);
    const formattedBalance = formatTokenAmount(balance, tokenInfo.decimals);
    
    console.log('═══════════════════════════════════════');
    console.log(`💰 Balance: ${formatNumber(formattedBalance)} ${tokenInfo.symbol}`);
    console.log(`   Raw: ${balance.toString()} (wei)`);
    console.log('═══════════════════════════════════════\n');
    
    // Calculate percentage of total supply
    const percentage = (Number(balance) / Number(tokenInfo.totalSupply)) * 100;
    if (percentage > 0) {
      console.log(`📈 Holds ${percentage.toFixed(4)}% of total supply\n`);
    }
    
    console.log('✅ Check complete!\n');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

main();
