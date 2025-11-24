import { motion } from 'framer-motion';

const StoryCard = ({ story, onClick }) => {
  const formatDate = (timestamp) => {
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const truncateAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="glass glass-hover rounded-2xl p-6 cursor-pointer"
    >
      <h3 className="text-2xl font-bold text-white mb-3">
        {story.title}
      </h3>
      
      <p className="text-gray-300 mb-4 line-clamp-3">
        {story.firstParagraph}
      </p>

      <div className="flex justify-between items-center text-sm text-gray-400">
        <div className="flex items-center space-x-2">
          <span>👤</span>
          <span>{truncateAddress(story.creator)}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>📅</span>
          <span>{formatDate(story.createdAt)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center space-x-2">
        <span className="text-cyan-400">📝</span>
        <span className="text-gray-300 text-sm">
          {story.paragraphCount} paragraph{story.paragraphCount !== 1 ? 's' : ''}
        </span>
      </div>
    </motion.div>
  );
};

export default StoryCard;
