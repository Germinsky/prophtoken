import { ethers } from 'ethers';
import { config, ERC20_ABI } from './config.js';

/**
 * Get provider instance
 * @returns {ethers.JsonRpcProvider}
 */
export function getProvider() {
  return new ethers.JsonRpcProvider(config.rpcUrl);
}

/**
 * Get contract instance (read-only)
 * @returns {ethers.Contract}
 */
export function getContract() {
  const provider = getProvider();
  return new ethers.Contract(config.tokenAddress, ERC20_ABI, provider);
}

/**
 * Get contract instance with signer (for transactions)
 * @returns {ethers.Contract}
 */
export function getContractWithSigner() {
  if (!config.privateKey) {
    throw new Error('PRIVATE_KEY not set in .env - required for transactions');
  }
  
  const provider = getProvider();
  const wallet = new ethers.Wallet(config.privateKey, provider);
  return new ethers.Contract(config.tokenAddress, ERC20_ABI, wallet);
}

/**
 * Get token metadata
 * @returns {Promise<Object>}
 */
export async function getTokenInfo() {
  const contract = getContract();
  
  const [name, symbol, decimals, totalSupply] = await Promise.all([
    contract.name(),
    contract.symbol(),
    contract.decimals(),
    contract.totalSupply()
  ]);
  
  return {
    name,
    symbol,
    decimals: Number(decimals),
    totalSupply
  };
}

/**
 * Get balance for an address
 * @param {string} address - Wallet address
 * @returns {Promise<bigint>}
 */
export async function getBalance(address) {
  const contract = getContract();
  return await contract.balanceOf(address);
}

/**
 * Get total supply
 * @returns {Promise<bigint>}
 */
export async function getTotalSupply() {
  const contract = getContract();
  return await contract.totalSupply();
}

/**
 * Transfer tokens
 * @param {string} to - Recipient address
 * @param {string} amount - Amount to transfer (in token units)
 * @returns {Promise<Object>}
 */
export async function transferTokens(to, amount) {
  const contract = getContractWithSigner();
  const tokenInfo = await getTokenInfo();
  const amountWei = ethers.parseUnits(amount, tokenInfo.decimals);
  
  console.log(`Transferring ${amount} ${tokenInfo.symbol} to ${to}...`);
  
  const tx = await contract.transfer(to, amountWei);
  console.log(`Transaction sent: ${tx.hash}`);
  
  const receipt = await tx.wait();
  console.log(`Transaction confirmed in block ${receipt.blockNumber}`);
  
  return {
    hash: tx.hash,
    blockNumber: receipt.blockNumber,
    gasUsed: receipt.gasUsed.toString()
  };
}

/**
 * Approve spender
 * @param {string} spender - Spender address
 * @param {string} amount - Amount to approve (in token units)
 * @returns {Promise<Object>}
 */
export async function approveTokens(spender, amount) {
  const contract = getContractWithSigner();
  const tokenInfo = await getTokenInfo();
  const amountWei = ethers.parseUnits(amount, tokenInfo.decimals);
  
  console.log(`Approving ${amount} ${tokenInfo.symbol} for ${spender}...`);
  
  const tx = await contract.approve(spender, amountWei);
  console.log(`Transaction sent: ${tx.hash}`);
  
  const receipt = await tx.wait();
  console.log(`Transaction confirmed in block ${receipt.blockNumber}`);
  
  return {
    hash: tx.hash,
    blockNumber: receipt.blockNumber,
    gasUsed: receipt.gasUsed.toString()
  };
}

/**
 * Get allowance
 * @param {string} owner - Owner address
 * @param {string} spender - Spender address
 * @returns {Promise<bigint>}
 */
export async function getAllowance(owner, spender) {
  const contract = getContract();
  return await contract.allowance(owner, spender);
}
