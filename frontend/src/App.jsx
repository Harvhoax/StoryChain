import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WalletContext } from './context/WalletContext';
import Navbar from './components/Navbar';
import BrowseStories from './components/BrowseStories';
import CreateStoryForm from './components/CreateStoryForm';
import StoryView from './components/StoryView';
import UserProfile from './components/UserProfile';

function App() {
  const { currentAccount } = useContext(WalletContext);
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedStoryId, setSelectedStoryId] = useState(null);

  const handleStoryClick = (storyId) => {
    setSelectedStoryId(storyId);
    setActiveTab('view');
  };

  const handleBackToStories = () => {
    setSelectedStoryId(null);
    setActiveTab('browse');
  };

  const handleStoryCreated = () => {
    setActiveTab('browse');
  };

  return (
    <div className="min-h-screen">
      <div className="gradient-bg"></div>
      
      <Navbar />

      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {currentAccount && <UserProfile />}

          {activeTab !== 'view' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center space-x-4 mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab('browse')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeTab === 'browse'
                    ? 'glow-button'
                    : 'glass text-white'
                }`}
              >
                📚 Browse Stories
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab('create')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeTab === 'create'
                    ? 'glow-button'
                    : 'glass text-white'
                }`}
              >
                ✨ Create Story
              </motion.button>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {activeTab === 'browse' && (
              <motion.div
                key="browse"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <BrowseStories onStoryClick={handleStoryClick} />
              </motion.div>
            )}

            {activeTab === 'create' && (
              <motion.div
                key="create"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <CreateStoryForm onStoryCreated={handleStoryCreated} />
              </motion.div>
            )}

            {activeTab === 'view' && selectedStoryId !== null && (
              <motion.div
                key="view"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <StoryView
                  storyId={selectedStoryId}
                  onBack={handleBackToStories}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {!currentAccount && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-8 text-center mt-12"
            >
              <div className="text-6xl mb-4">🔐</div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Connect Your Wallet
              </h2>
              <p className="text-gray-400">
                Connect your MetaMask wallet to start creating and contributing to stories!
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <footer className="glass mt-12 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            Built with ❤️ on the blockchain • 100% Gas-Free on Ganache
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
