import { useContext } from 'react';
import { motion } from 'framer-motion';
import { WalletContext } from '../context/WalletContext';

const Navbar = () => {
  const { currentAccount, connectWallet, isConnecting } = useContext(WalletContext);

  const truncateAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-3"
        >
          <div className="text-3xl">📖</div>
          <h1 className="text-2xl font-bold text-white">
            Blockchain Story Chain
          </h1>
        </motion.div>

        <div className="flex items-center space-x-4">
          {currentAccount ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="glass px-6 py-3 rounded-full"
            >
              <span className="text-white font-medium">
                {truncateAddress(currentAccount)}
              </span>
            </motion.div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={connectWallet}
              disabled={isConnecting}
              className="glow-button"
            >
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </motion.button>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
