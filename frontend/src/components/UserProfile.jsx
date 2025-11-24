import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { WalletContext } from '../context/WalletContext';
import { getUserReputation } from '../services/storyChain';

const UserProfile = () => {
  const { currentAccount, provider } = useContext(WalletContext);
  const [reputation, setReputation] = useState(0);

  useEffect(() => {
    const loadReputation = async () => {
      if (currentAccount && provider) {
        const rep = await getUserReputation(provider, currentAccount);
        setReputation(rep);
      }
    };

    loadReputation();
  }, [currentAccount, provider]);

  if (!currentAccount) {
    return null;
  }

  const truncateAddress = (address) => {
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6 mb-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">
            Your Profile
          </h3>
          <p className="text-gray-400 text-sm">
            {truncateAddress(currentAccount)}
          </p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-cyan-400">
            {reputation}
          </div>
          <div className="text-gray-400 text-sm">
            Reputation
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default UserProfile;
