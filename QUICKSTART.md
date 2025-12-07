# 🚀 PROPH Token Manager - Quick Reference

## ✅ Project Created Successfully!

**Location**: `/home/digitalprophets/proph-token-manager/`

**Status**: ✅ Installed & Tested
- Dependencies installed (ethers.js v6)
- Connection to Base mainnet verified
- Token contract confirmed (1B PROPH supply)
- Git repository initialized

---

## 📊 Token Information

- **Name**: Prophets
- **Symbol**: PROPH
- **Decimals**: 18
- **Total Supply**: 1,000,000,000 PROPH
- **Contract**: `0x1890E4f2668b98170B618bA45Bc1B5721ACf9575`
- **Network**: Base Mainnet (Chain ID: 8453)
- **RPC**: https://mainnet.base.org

---

## 🎯 Quick Commands

### Check Token Supply
```bash
cd /home/digitalprophets/proph-token-manager
npm run check-supply
```

### Check Any Address Balance
```bash
npm run check-balance 0xYourAddressHere
```

### Test Connection
```bash
npm run test
```

### Run Dashboard
```bash
npm start
```

---

## 💻 Code Examples

### Basic Balance Check
```javascript
import { getBalance, getTokenInfo } from './src/contract.js';
import { formatTokenAmount } from './src/utils.js';

const address = '0x1890E4f2668b98170B618bA45Bc1B5721ACf9575';
const tokenInfo = await getTokenInfo();
const balance = await getBalance(address);
const formatted = formatTokenAmount(balance, tokenInfo.decimals);

console.log(`Balance: ${formatted} ${tokenInfo.symbol}`);
```

### Supply & Cap Checks
```javascript
import { getTotalSupply, getTokenInfo } from './src/contract.js';

const tokenInfo = await getTokenInfo();
const supply = await getTotalSupply();

// Use for cap checks
const maxSupply = 1000000000n * (10n ** BigInt(tokenInfo.decimals));
const canMintMore = supply < maxSupply;

console.log(`Supply: ${supply}`);
console.log(`Can mint more: ${canMintMore}`);
```

### User Balance for Stake Input
```javascript
import { getBalance } from './src/contract.js';

const userAddr = '0xUserAddress';
const userBalance = await getBalance(userAddr);

// Use this balance for stake input validation
console.log(`User can stake up to: ${userBalance}`);
```

---

## 🔧 Advanced Usage

### Transfer Tokens (requires private key in .env)
```javascript
import { transferTokens } from './src/contract.js';

const result = await transferTokens('0xRecipient', '100');
console.log(`Tx: ${result.hash}`);
```

### Approve Spending
```javascript
import { approveTokens } from './src/contract.js';

const result = await approveTokens('0xSpender', '1000');
console.log(`Approved: ${result.hash}`);
```

### Check Allowance
```javascript
import { getAllowance } from './src/contract.js';

const allowance = await getAllowance('0xOwner', '0xSpender');
console.log(`Allowance: ${allowance}`);
```

---

## 📁 Project Structure

```
proph-token-manager/
├── src/
│   ├── config.js           # ERC-20 ABI & configuration
│   ├── contract.js         # All contract interaction functions
│   ├── utils.js            # Formatting & validation utilities
│   ├── index.js            # Main dashboard
│   ├── check-balance.js    # Balance checker CLI
│   ├── check-supply.js     # Supply checker CLI
│   └── test-connection.js  # Connection tester
├── package.json
├── .env                    # Your config (not committed)
├── .env.example           # Template
└── README.md              # Full documentation
```

---

## 🔐 Environment Setup

Edit `.env` file:
```env
BASE_RPC_URL=https://mainnet.base.org
TOKEN_CONTRACT_ADDRESS=0x1890E4f2668b98170B618bA45Bc1B5721ACf9575
USER_ADDRESS=0xYourAddressHere
PRIVATE_KEY=your_private_key_here  # Optional, for transactions
```

---

## 🌐 Useful Links

- **BaseScan Contract**: https://basescan.org/address/0x1890E4f2668b98170B618bA45Bc1B5721ACf9575
- **Base Docs**: https://docs.base.org
- **Ethers.js v6 Docs**: https://docs.ethers.org/v6/

---

## 🎨 Example Integrations

### Staking Contract Integration
```javascript
// Check user balance before stake
const userBalance = await getBalance(userAddress);
const stakeAmount = parseTokenAmount('100', 18);

if (userBalance >= stakeAmount) {
  // Proceed with staking
  await approveTokens(stakingContract, '100');
  // Then call staking contract...
}
```

### Supply Cap Check
```javascript
const supply = await getTotalSupply();
const CAP = parseTokenAmount('1000000000', 18);

if (supply >= CAP) {
  console.log('Max supply reached!');
}
```

---

## 🚀 Next Steps

1. **Set your address in .env**:
   ```bash
   nano .env
   # Set USER_ADDRESS=0xYourRealAddress
   ```

2. **Run the dashboard**:
   ```bash
   npm start
   ```

3. **Check your balance**:
   ```bash
   npm run check-balance
   ```

4. **Integrate into your project**:
   - Copy `src/contract.js` for contract functions
   - Copy `src/utils.js` for formatting utilities
   - Import and use in your code

---

**Built by Digital Prophets** 🔮

Ready to use! All functions tested and working on Base mainnet.
