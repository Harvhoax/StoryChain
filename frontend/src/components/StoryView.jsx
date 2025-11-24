import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WalletContext } from '../context/WalletContext';
import { getStory, getParagraph, getPendingParagraphs, addParagraph, voteForParagraph } from '../services/storyChain';
import PendingParagraphCard from './PendingParagraphCard';

const StoryView = ({ storyId, onBack }) => {
  const { provider, signer, currentAccount } = useContext(WalletContext);
  const [story, setStory] = useState(null);
  const [paragraphs, setParagraphs] = useState([]);
  const [pendingParagraphs, setPendingParagraphs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newParagraph, setNewParagraph] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadStoryData = async () => {
    setLoading(true);
    try {
      const storyData = await getStory(provider, storyId);
      setStory(storyData);

      // Load accepted paragraphs
      const paragraphPromises = storyData.paragraphIds.map(id => 
        getParagraph(provider, id)
      );
      const loadedParagraphs = await Promise.all(paragraphPromises);
      setParagraphs(loadedParagraphs);

      // Load pending paragraphs
      const pendingIds = await getPendingParagraphs(provider, storyId);
      const pendingPromises = pendingIds.map(id => getParagraph(provider, id));
      const loadedPending = await Promise.all(pendingPromises);
      setPendingParagraphs(loadedPending);
    } catch (error) {
      console.error('Error loading story:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (provider && storyId !== null) {
      loadStoryData();
    }
  }, [provider, storyId]);

  const handleAddParagraph = async (e) => {
    e.preventDefault();

    if (!currentAccount) {
      alert('Please connect your wallet!');
      return;
    }

    if (!newParagraph.trim()) {
      alert('Please write a paragraph!');
      return;
    }

    setIsSubmitting(true);

    try {
      const lastParagraphId = paragraphs.length > 0 
        ? paragraphs[paragraphs.length - 1].id 
        : 0;

      const result = await addParagraph(signer, storyId, lastParagraphId, newParagraph);

      if (result.success) {
        alert('Paragraph submitted! It needs 3 votes to be accepted. 🗳️');
        setNewParagraph('');
        await loadStoryData();
      } else {
        alert(`Failed to add paragraph: ${result.error}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVote = async (paragraphId) => {
    if (!currentAccount) {
      alert('Please connect your wallet!');
      return;
    }

    try {
      const result = await voteForParagraph(signer, paragraphId);

      if (result.success) {
        alert('Vote cast successfully! ✅');
        await loadStoryData();
      } else {
        alert(`Failed to vote: ${result.error}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while voting.');
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto"
    >
      <motion.button
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={onBack}
        className="glass px-6 py-3 rounded-full text-white mb-6 flex items-center space-x-2"
      >
        <span>←</span>
        <span>Back to Stories</span>
      </motion.button>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass rounded-2xl p-8 mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-4">
          {story?.title}
        </h1>
        <div className="flex items-center space-x-4 text-gray-400 text-sm">
          <span>👤 {truncateAddress(story?.creator)}</span>
          <span>📅 {formatDate(story?.createdAt)}</span>
        </div>
      </motion.div>

      <div className="space-y-6 mb-8">
        <h2 className="text-2xl font-bold text-white">📖 Story</h2>
        <AnimatePresence>
          {paragraphs.map((para, index) => (
            <motion.div
              key={para.id.toString()}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6"
            >
              <p className="text-gray-200 leading-relaxed mb-4">
                {para.content}
              </p>
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>✍️ {truncateAddress(para.author)}</span>
                <span>{formatDate(para.timestamp)}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {pendingParagraphs.length > 0 && (
        <div className="space-y-6 mb-8">
          <h2 className="text-2xl font-bold text-yellow-400">
            🗳️ Pending Paragraphs (Need Votes!)
          </h2>
          {pendingParagraphs.map((para) => (
            <PendingParagraphCard
              key={para.id.toString()}
              paragraph={para}
              onVote={() => handleVote(para.id)}
            />
          ))}
        </div>
      )}

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass rounded-2xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6">
          ✨ Continue the Story
        </h2>
        <form onSubmit={handleAddParagraph} className="space-y-4">
          <textarea
            value={newParagraph}
            onChange={(e) => setNewParagraph(e.target.value)}
            placeholder="Write the next paragraph of this story..."
            className="glass-textarea"
            disabled={isSubmitting}
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting || !currentAccount}
            className="glow-button-cyan w-full"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <div className="spinner mr-3"></div>
                Submitting...
              </span>
            ) : (
              '📝 Submit Paragraph'
            )}
          </motion.button>
          {!currentAccount && (
            <p className="text-center text-yellow-400 text-sm">
              Connect your wallet to contribute
            </p>
          )}
        </form>
      </motion.div>
    </motion.div>
  );
};

export default StoryView;
