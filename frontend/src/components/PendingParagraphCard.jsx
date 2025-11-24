import { motion } from 'framer-motion';

const PendingParagraphCard = ({ paragraph, onVote }) => {
  const formatDate = (timestamp) => {
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const votesNeeded = 3 - Number(paragraph.votes);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.01 }}
      className="pending-card rounded-xl p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-gray-200 leading-relaxed mb-4">
            {paragraph.content}
          </p>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <span>✍️ {truncateAddress(paragraph.author)}</span>
            <span>📅 {formatDate(paragraph.timestamp)}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-yellow-400/20">
        <div className="flex items-center space-x-2">
          <span className="text-yellow-400 font-bold">
            {paragraph.votes.toString()} / 3 votes
          </span>
          {votesNeeded > 0 && (
            <span className="text-gray-400 text-sm">
              ({votesNeeded} more needed)
            </span>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onVote}
          className="glow-button-magenta px-6 py-2"
        >
          👍 Vote
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PendingParagraphCard;
