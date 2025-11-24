const fc = require("fast-check");

/**
 * Generator for story titles (1-100 characters)
 */
const titleGen = fc.string({ minLength: 1, maxLength: 100 });

/**
 * Generator for paragraph content (1-1000 characters)
 */
const contentGen = fc.string({ minLength: 1, maxLength: 1000 });

/**
 * Generator for vote counts (1-10 votes)
 */
const voteCountGen = fc.integer({ min: 1, max: 10 });

/**
 * Generator for story IDs (0-99)
 */
const storyIdGen = fc.integer({ min: 0, max: 99 });

/**
 * Generator for paragraph IDs (0-99)
 */
const paragraphIdGen = fc.integer({ min: 0, max: 99 });

module.exports = {
  titleGen,
  contentGen,
  voteCountGen,
  storyIdGen,
  paragraphIdGen
};
