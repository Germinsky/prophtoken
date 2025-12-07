import { ethers } from 'ethers';

/**
 * Format token amount from wei to human-readable format
 * @param {bigint} amount - Amount in wei
 * @param {number} decimals - Token decimals
 * @returns {string} Formatted amount
 */
export function formatTokenAmount(amount, decimals = 18) {
  return ethers.formatUnits(amount, decimals);
}

/**
 * Parse human-readable amount to wei
 * @param {string} amount - Human-readable amount
 * @param {number} decimals - Token decimals
 * @returns {bigint} Amount in wei
 */
export function parseTokenAmount(amount, decimals = 18) {
  return ethers.parseUnits(amount, decimals);
}

/**
 * Format address for display
 * @param {string} address - Ethereum address
 * @returns {string} Shortened address
 */
export function formatAddress(address) {
  if (!address) return 'N/A';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Check if address is valid
 * @param {string} address - Ethereum address
 * @returns {boolean}
 */
export function isValidAddress(address) {
  try {
    return ethers.isAddress(address);
  } catch {
    return false;
  }
}

/**
 * Add thousands separators to number
 * @param {string|number} num - Number to format
 * @returns {string}
 */
export function formatNumber(num) {
  return parseFloat(num).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  });
}

/**
 * Calculate percentage
 * @param {bigint} part - Part value
 * @param {bigint} total - Total value
 * @returns {string} Percentage with 2 decimals
 */
export function calculatePercentage(part, total) {
  if (total === 0n) return '0.00';
  const percentage = (Number(part) / Number(total)) * 100;
  return percentage.toFixed(2);
}
