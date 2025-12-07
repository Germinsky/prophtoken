# 🔥 PROPH Token Manager

> Interact with the PROPH token contract on Base mainnet using ethers.js v6

## 📦 Features

- ✅ Check token balances for any address
- ✅ Query total supply and token information
- ✅ Transfer tokens (requires private key)
- ✅ Approve spending allowances
- ✅ Check allowances
- ✅ Test network connectivity
- ✅ Full ERC-20 interface support

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your settings
```

Required settings in `.env`:
```env
BASE_RPC_URL=https://mainnet.base.org
TOKEN_CONTRACT_ADDRESS=0x1890E4f2668b98170B618bA45Bc1B5721ACf9575
USER_ADDRESS=0xYourAddressHere
```

Optional (for transactions):
```env
PRIVATE_KEY=your_private_key_here
```

### 3. Test Connection

```bash
npm run test
```

## 📖 Usage

### Check Token Balance

```bash
# Check configured user address
npm run check-balance

# Check specific address
npm run check-balance 0x1234...5678
```

### Check Total Supply

```bash
npm run check-supply
```

### Run Full Dashboard

```bash
npm start
```

## 🔧 Programmatic Usage

```javascript
import { getBalance, getTokenInfo, getTotalSupply } from './src/contract.js';
import { formatTokenAmount } from './src/utils.js';

// Get token information
const tokenInfo = await getTokenInfo();
console.log(`Token: ${tokenInfo.name} (${tokenInfo.symbol})`);

// Get total supply
const supply = await getTotalSupply();
console.log(`Supply: ${formatTokenAmount(supply, tokenInfo.decimals)}`);

// Check user balance
const userAddr = '0xYourAddress...';
const balance = await getBalance(userAddr);
console.log(`Balance: ${formatTokenAmount(balance, tokenInfo.decimals)}`);
```

## 📋 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run main dashboard |
| `npm run check-balance [ADDRESS]` | Check token balance |
| `npm run check-supply` | Check total supply |
| `npm run test` | Test network connection |

## 🏗️ Project Structure

```
proph-token-manager/
├── src/
│   ├── config.js           # Configuration and ABI
│   ├── contract.js         # Contract interaction functions
│   ├── utils.js            # Utility functions
│   ├── index.js            # Main dashboard
│   ├── check-balance.js    # Balance checker script
│   ├── check-supply.js     # Supply checker script
│   └── test-connection.js  # Connection tester
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## 🔐 Security

**⚠️ NEVER commit your `.env` file or share your private key!**

- Keep your `PRIVATE_KEY` secure
- Use environment variables for sensitive data
- The `.gitignore` is configured to exclude `.env` files

## 🌐 Base Mainnet Details

- **Chain ID**: 8453
- **RPC URL**: https://mainnet.base.org
- **Explorer**: https://basescan.org
- **PROPH Contract**: `0x1890E4f2668b98170B618bA45Bc1B5721ACf9575`

## 📚 API Reference

### Contract Functions

#### Read Functions
- `getTokenInfo()` - Get name, symbol, decimals, total supply
- `getBalance(address)` - Get token balance for address
- `getTotalSupply()` - Get total token supply
- `getAllowance(owner, spender)` - Get approved allowance

#### Write Functions (requires PRIVATE_KEY)
- `transferTokens(to, amount)` - Transfer tokens
- `approveTokens(spender, amount)` - Approve spender

### Utility Functions
- `formatTokenAmount(amount, decimals)` - Format wei to readable
- `parseTokenAmount(amount, decimals)` - Parse readable to wei
- `formatAddress(address)` - Shorten address for display
- `isValidAddress(address)` - Validate Ethereum address
- `formatNumber(num)` - Add thousands separators
- `calculatePercentage(part, total)` - Calculate percentage

## 🛠️ Troubleshooting

### RPC Connection Issues

If you get connection errors, try alternative RPCs:

```env
BASE_RPC_URL=https://base.gateway.tenderly.co
# or
BASE_RPC_URL=https://base-mainnet.public.blastapi.io
```

### Contract Address Issues

Verify the contract address on BaseScan:
https://basescan.org/address/0x1890E4f2668b98170B618bA45Bc1B5721ACf9575

### Balance Shows Zero

- Ensure the address is correct
- Verify the address has tokens on Base mainnet (not a different network)

## 📝 License

MIT License - Copyright 2025 Digital Prophets

## 🤝 Contributing

Contributions welcome! Please open an issue or PR.

## 🔗 Links

- [Base Documentation](https://docs.base.org)
- [Ethers.js v6 Docs](https://docs.ethers.org/v6/)
- [Digital Prophets](https://digitalprophets.blog)

---

**Built by Digital Prophets** 🔮
