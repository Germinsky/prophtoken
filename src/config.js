import dotenv from 'dotenv';
dotenv.config();

// Standard ERC-20 ABI (includes common functions)
export const ERC20_ABI = [
  // Read functions
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address owner) view returns (uint256)',
  'function allowance(address owner, address spender) view returns (uint256)',
  
  // Write functions
  'function transfer(address to, uint256 amount) returns (bool)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function transferFrom(address from, address to, uint256 amount) returns (bool)',
  
  // Events
  'event Transfer(address indexed from, address indexed to, uint256 value)',
  'event Approval(address indexed owner, address indexed spender, uint256 value)'
];

// Configuration
export const config = {
  rpcUrl: process.env.BASE_RPC_URL || 'https://mainnet.base.org',
  tokenAddress: process.env.TOKEN_CONTRACT_ADDRESS || '0x1890E4f2668b98170B618bA45Bc1B5721ACf9575',
  privateKey: process.env.PRIVATE_KEY,
  userAddress: process.env.USER_ADDRESS
};

// Validate configuration
export function validateConfig() {
  if (!config.rpcUrl) {
    throw new Error('BASE_RPC_URL not set in .env');
  }
  if (!config.tokenAddress) {
    throw new Error('TOKEN_CONTRACT_ADDRESS not set in .env');
  }
  return true;
}
