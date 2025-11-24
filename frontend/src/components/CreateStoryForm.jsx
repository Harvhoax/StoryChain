import { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { WalletContext } from '../context/WalletContext';
import { createStory } from '../services/storyChain';

const CreateStoryForm = ({ onStoryCreated }) => {
  const { signer, currentAccount } = useContext(WalletContext);
  const [title, setTitle] = useState('');
  const [firstParagraph, setFirstParagraph] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentAccount) {
      alert('Please connect your wallet first!');
      return;
    }

    if (!title.trim() || !firstParagraph.trim()) {
      alert('Please fill in all fields!');
      return;
    }

    setIsCreating(true);

    try {
      const result = await createStory(signer, title, firstParagraph);
      
      if (result.success) {
        alert('Story created successfully! 🎉');
        setTitle('');
        setFirstParagraph('');
        if (onStoryCreated) onStoryCreated();
      } else {
        alert(`Failed to create story: ${result.error}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while creating the story.');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-8 max-w-3xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-6">
        ✨ Create a New Story
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-white font-medium mb-2">
            Story Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter an engaging title..."
            className="glass-input"
            disabled={isCreating}
          />
        </div>

        <div>
          <label className="block text-white font-medium mb-2">
            First Paragraph
          </label>
          <textarea
            value={firstParagraph}
            onChange={(e) => setFirstParagraph(e.target.value)}
            placeholder="Start your story here... Make it captivating!"
            className="glass-textarea"
            disabled={isCreating}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isCreating || !currentAccount}
          className="glow-button w-full text-lg"
        >
          {isCreating ? (
            <span className="flex items-center justify-center">
              <div className="spinner mr-3"></div>
              Creating Story...
            </span>
          ) : (
            '🚀 Create Story'
          )}
        </motion.button>

        {!currentAccount && (
          <p className="text-center text-yellow-400 text-sm">
            Please connect your wallet to create a story
          </p>
        )}
      </form>
    </motion.div>
  );
};

export default CreateStoryForm;
