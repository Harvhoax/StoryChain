# 🦊 MetaMask & Ganache Configuration Guide

This guide focuses specifically on setting up MetaMask with Ganache for a seamless, gas-free experience.

## 🎯 What You'll Achieve

By the end of this guide, you'll have:
- ✅ Ganache running with 10 accounts (100 ETH each)
- ✅ MetaMask connected to your local Ganache network
- ✅ A test account imported with 100 free ETH
- ✅ Ready to use the dApp without any costs!

---

## Part 1: Setting Up Ganache

### Download and Install Ganache

1. Go to [https://trufflesuite.com/ganache/](https://trufflesuite.com/ganache/)
2. Download the version for your operating system
3. Install Ganache

### Start Ganache

1. **Open Ganache**
2. You'll see two options:
   - **Quickstart** - Creates a workspace instantly
   - **New Workspace** - Allows custom configuration

3. **Click "Quickstart"** for this project

### Understanding the Ganache Interface

Once Ganache starts, you'll see:

- **RPC Server**: `http://127.0.0.1:8545` (this is what we'll connect to)
- **Network ID**: `1337` (also called Chain ID)
- **10 Accounts**: Each with 100 ETH
- **Private Keys**: Click the key icon 🔑 to reveal

**Important**: Keep Ganache running while using the dApp!

---

## Part 2: Configuring MetaMask

### Install MetaMask

If you haven't already:
1. Go to [https://metamask.io/](https://metamask.io/)
2. Click "Download"
3. Add the extension to your browser
4. Create a new wallet or import an existing one

### Add Ganache Network to MetaMask

Follow these steps carefully:

1. **Open MetaMask** in your browser

2. **Click the network dropdown** at the top center
   - It might say "Ethereum Mainnet" or another network name

3. **Click "Add Network"**

4. **Click "Add a network manually"** at the bottom

5. **Enter the following details EXACTLY**:

   ```
   Network Name: Ganache Local
   New RPC URL: http://127.0.0.1:8545
   Chain ID: 1337
   Currency Symbol: ETH
   Block Explorer URL: (leave blank)
   ```

6. **Click "Save"**

7. **Switch to the Ganache Local network**
   - Click the network dropdown again
   - Select "Ganache Local"

### Import a Ganache Account

Now let's import an account with 100 ETH:

1. **In Ganache**, find the first account in the list

2. **Click the key icon** 🔑 on the right side of that account

3. **Copy the private key** that appears
   - It will look like: `0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d`

4. **In MetaMask**:
   - Click your **account icon** (top right, circular icon)
   - Click **"Import Account"**
   - Make sure "Private Key" is selected
   - **Paste the private key** you copied
   - Click **"Import"**

5. **Success!** You should now see **100 ETH** in your MetaMask wallet

### Verify Everything is Working

Check these things:

- ✅ MetaMask shows "Ganache Local" as the current network
- ✅ Your account balance shows 100 ETH
- ✅ Ganache is still running
- ✅ The account address in MetaMask matches one in Ganache

---

## Part 3: Using Multiple Accounts (Optional)

Want to test voting and interactions between different users?

1. **Import another account** from Ganache using the same process
2. **Switch between accounts** in MetaMask:
   - Click the account icon
   - Select the account you want to use

Each account has its own 100 ETH!

---

## Part 4: Understanding the Gas-Free Experience

### Why is it Free?

- **Local Blockchain**: Ganache runs entirely on your computer
- **Fake ETH**: The 100 ETH in each account is not real
- **No Real Transactions**: Everything happens locally
- **Instant Confirmation**: No waiting for miners

### What Happens When You Make a Transaction?

1. You click a button in the dApp (e.g., "Create Story")
2. MetaMask pops up asking for confirmation
3. You see a "Gas Fee" in MetaMask - **this is fake ETH!**
4. Click "Confirm"
5. The transaction is processed instantly by Ganache
6. Your fake ETH balance decreases slightly (but you have 100!)

**Key Point**: You're not spending real money. The ETH is fake and locally generated.

---

## 🔧 Troubleshooting

### MetaMask says "Wrong Network"

**Solution**: 
- Click the network dropdown in MetaMask
- Select "Ganache Local"
- Refresh the dApp page

### MetaMask shows 0 ETH

**Possible causes**:
1. **Ganache isn't running** → Start Ganache
2. **Wrong network selected** → Switch to "Ganache Local"
3. **Account not imported** → Import an account from Ganache

### "Nonce too high" error

**Solution**:
1. In MetaMask, click your account icon
2. Go to **Settings** → **Advanced**
3. Click **"Clear activity tab data"**
4. Refresh the dApp

### Transaction Stuck or Pending

**Solution**:
1. Make sure Ganache is running
2. Restart Ganache
3. In MetaMask: Settings → Advanced → Reset Account
4. Refresh the dApp

### Can't Connect to Ganache

**Check**:
- Ganache is running
- RPC URL in MetaMask is exactly: `http://127.0.0.1:8545`
- Chain ID is exactly: `1337`
- No typos in the configuration

---

## 🔄 Starting Fresh

If you want to reset everything:

### Reset Ganache
1. Close Ganache
2. Reopen and click "Quickstart"
3. **Note**: This creates a new blockchain with new accounts

### Reset MetaMask
1. Settings → Advanced → Reset Account
2. This clears transaction history

### Redeploy the Contract
```bash
npm run deploy
```

---

## 📝 Quick Reference

### Ganache Details
```
RPC URL: http://127.0.0.1:8545
Chain ID: 1337
Network ID: 1337
```

### MetaMask Network Configuration
```
Network Name: Ganache Local
RPC URL: http://127.0.0.1:8545
Chain ID: 1337
Currency Symbol: ETH
```

---

## ✅ Checklist Before Using the dApp

- [ ] Ganache is running
- [ ] MetaMask is installed
- [ ] Ganache Local network added to MetaMask
- [ ] Currently on Ganache Local network
- [ ] Account imported from Ganache
- [ ] Account shows 100 ETH
- [ ] Contract deployed (`npm run deploy`)
- [ ] Frontend running (`npm run dev`)

---

## 🎉 You're Ready!

Once you've completed all the steps above, you're ready to use the Blockchain Story Chain dApp completely free!

**Remember**: 
- Keep Ganache running while using the dApp
- All transactions are free (using fake ETH)
- You can experiment without any risk
- Perfect for learning blockchain development!

---

**Need more help?** Check the main README.md or SETUP_GUIDE.md for additional information.
