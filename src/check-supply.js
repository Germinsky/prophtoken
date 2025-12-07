#!/usr/bin/env node

import { getTotalSupply, getTokenInfo, getProvider } from './contract.js';
import { config, validateConfig } from './config.js';
import { formatTokenAmount, formatNumber } from './utils.js';

async function main() {
  try {
    console.log('📊 PROPH Token Supply Checker\n');
    console.log('═══════════════════════════════════════\n');
    
    // Validate config
    validateConfig();
    
    console.log(`Contract: ${config.tokenAddress}`);
    console.log(`Network: Base Mainnet\n`);
    
    // Get provider info
    const provider = getProvider();
    const network = await provider.getNetwork();
    const blockNumber = await provider.getBlockNumber();
    
    console.log(`Chain ID: ${network.chainId}`);
    console.log(`Block Number: ${blockNumber}\n`);
    
    // Get token info
    console.log('⏳ Fetching token information...\n');
    const tokenInfo = await getTokenInfo();
    
    console.log('═══════════════════════════════════════');
    console.log('📦 TOKEN INFORMATION');
    console.log('═══════════════════════════════════════');
    console.log(`Name: ${tokenInfo.name}`);
    console.log(`Symbol: ${tokenInfo.symbol}`);
    console.log(`Decimals: ${tokenInfo.decimals}`);
    console.log('═══════════════════════════════════════\n');
    
    // Get supply
    const supply = tokenInfo.totalSupply;
    const formattedSupply = formatTokenAmount(supply, tokenInfo.decimals);
    
    console.log('═══════════════════════════════════════');
    console.log('💎 TOTAL SUPPLY');
    console.log('═══════════════════════════════════════');
    console.log(`${formatNumber(formattedSupply)} ${tokenInfo.symbol}`);
    console.log(`Raw: ${supply.toString()}`);
    console.log('═══════════════════════════════════════\n');
    
    // Calculate market cap potential (example)
    const examplePrice = 1.0; // $1 per token
    const marketCap = parseFloat(formattedSupply) * examplePrice;
    console.log(`💰 Market Cap @ $${examplePrice}/token: $${formatNumber(marketCap)}\n`);
    
    console.log('✅ Check complete!\n');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
}

main();
