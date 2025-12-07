#!/usr/bin/env node

import { getBalance, getTokenInfo, getTotalSupply } from './contract.js';
import { config, validateConfig } from './config.js';
import { formatTokenAmount, formatNumber, formatAddress, calculatePercentage } from './utils.js';

async function main() {
  try {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║   🔥 PROPH Token Manager v1.0         ║');
    console.log('║   Base Mainnet - Digital Prophets     ║');
    console.log('╚════════════════════════════════════════╝\n');
    
    // Validate config
    validateConfig();
    
    console.log('⚙️  Configuration:');
    console.log(`   Contract: ${config.tokenAddress}`);
    console.log(`   RPC: ${config.rpcUrl}\n`);
    
    // Get token info
    console.log('📊 Fetching token information...\n');
    const tokenInfo = await getTokenInfo();
    
    console.log('╔════════════════════════════════════════╗');
    console.log('║ TOKEN INFORMATION                      ║');
    console.log('╚════════════════════════════════════════╝');
    console.log(`  Name:     ${tokenInfo.name}`);
    console.log(`  Symbol:   ${tokenInfo.symbol}`);
    console.log(`  Decimals: ${tokenInfo.decimals}\n`);
    
    // Get total supply
    const supply = await getTotalSupply();
    const formattedSupply = formatTokenAmount(supply, tokenInfo.decimals);
    
    console.log('╔════════════════════════════════════════╗');
    console.log('║ TOTAL SUPPLY                           ║');
    console.log('╚════════════════════════════════════════╝');
    console.log(`  ${formatNumber(formattedSupply)} ${tokenInfo.symbol}\n`);
    
    // Check user balance if address provided
    if (config.userAddress) {
      console.log('╔════════════════════════════════════════╗');
      console.log('║ YOUR BALANCE                           ║');
      console.log('╚════════════════════════════════════════╝');
      console.log(`  Address: ${formatAddress(config.userAddress)}`);
      
      const balance = await getBalance(config.userAddress);
      const formattedBalance = formatTokenAmount(balance, tokenInfo.decimals);
      const percentage = calculatePercentage(balance, supply);
      
      console.log(`  Balance: ${formatNumber(formattedBalance)} ${tokenInfo.symbol}`);
      console.log(`  Share:   ${percentage}% of total supply\n`);
    }
    
    console.log('╔════════════════════════════════════════╗');
    console.log('║ AVAILABLE COMMANDS                     ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('  npm run check-balance [ADDRESS]');
    console.log('  npm run check-supply');
    console.log('  npm run test\n');
    
    console.log('✅ All checks complete!\n');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error('\nStack:', error.stack);
    process.exit(1);
  }
}

main();
