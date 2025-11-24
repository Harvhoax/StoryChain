import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WalletContext } from '../context/WalletContext';
import { getAllStoryIds, getStory, getParagraph } from '../services/storyChain';
import StoryCard from './StoryCard';

const BrowseStories = ({ onStoryClick }) => {
  const { provider } = useContext(WalletContext);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadStories = async () => {
    if (!provider) return;

    setLoading(true);
    try {
      const storyIds = await getAllStoryIds(provider);
      
      const storyPromises = storyIds.map(async (id) => {
        const story = await getStory(provider, id);
        
        // Get first paragraph content
        let firstParagraph = '';
        if (story.paragraphIds.length > 0) {
          const para = await getParagraph(provider, story.paragraphIds[0]);
          firstParagraph = para.content;
        }

        return {
          id: story.id,
          title: story.title,
          creator: story.creator,
          createdAt: story.createdAt,
          firstParagraph,
          paragraphCount: story.paragraphIds.length,
          isActive: story.isActive
        };
      });

      const loadedStories = await Promise.all(storyPromises);
      setStories(loadedStories.reverse()); // Show newest first
    } catch (error) {
      console.error('Error loading stories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStories();
  }, [provider]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="spinner"></div>
      </div>
    );
  }

  if (stories.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-12 text-center"
      >
        <div className="text-6xl mb-4">📚</div>
        <h2 className="text-2xl font-bold text-white mb-2">
          No Stories Yet
        </h2>
        <p className="text-gray-400">
          Be the first to create a story and start the chain!
        </p>
      </motion.div>
    );
  }

  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-white mb-8"
      >
        📚 All Stories
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {stories.map((story, index) => (
            <motion.div
              key={story.id.toString()}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <StoryCard
                story={story}
                onClick={() => onStoryClick(story.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BrowseStories;
