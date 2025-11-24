const { ethers } = require("hardhat");

/**
 * Deployment fixture for StoryChain contract
 * Returns a fresh contract instance and test accounts
 */
async function deployStoryChainFixture() {
  const [owner, user1, user2, user3, user4, user5] = await ethers.getSigners();
  
  const StoryChain = await ethers.getContractFactory("StoryChain");
  const storyChain = await StoryChain.deploy();
  await storyChain.waitForDeployment();
  
  return { storyChain, owner, user1, user2, user3, user4, user5 };
}

/**
 * Helper to create a test story
 * @param {Contract} contract - StoryChain contract instance
 * @param {Signer} signer - Account to create story from
 * @param {string} title - Story title (default: "Test Story")
 * @param {string} content - First paragraph content (default: "Test content")
 * @returns {Object} Transaction receipt and story ID
 */
async function createStory(contract, signer, title = "Test Story", content = "Test content") {
  const tx = await contract.connect(signer).createStory(title, content);
  const receipt = await tx.wait();
  
  // Get the story ID from the event
  const event = receipt.logs.find(log => {
    try {
      return contract.interface.parseLog(log).name === "StoryCreated";
    } catch {
      return false;
    }
  });
  
  const storyId = event ? contract.interface.parseLog(event).args.storyId : 0n;
  
  return { tx, receipt, storyId: Number(storyId) };
}

/**
 * Helper to cast votes from multiple accounts
 * @param {Contract} contract - StoryChain contract instance
 * @param {number} paragraphId - Paragraph ID to vote for
 * @param {Array<Signer>} voters - Array of accounts to vote from
 * @returns {Array} Array of transaction receipts
 */
async function castVotes(contract, paragraphId, voters) {
  const receipts = [];
  for (const voter of voters) {
    const tx = await contract.connect(voter).voteForParagraph(paragraphId);
    const receipt = await tx.wait();
    receipts.push(receipt);
  }
  return receipts;
}

module.exports = {
  deployStoryChainFixture,
  createStory,
  castVotes
};
