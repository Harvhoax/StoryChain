const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { deployStoryChainFixture } = require("./helpers/fixtures");

describe("StoryChain Integration Tests", function () {
  
  describe("Complete Story Creation Workflow", function () {
    it("should create story and make it retrievable via getAllStoryIds", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      // Create a story
      await storyChain.connect(user1).createStory("Integration Test Story", "This is the first paragraph");
      
      // Verify story appears in getAllStoryIds
      const storyIds = await storyChain.getAllStoryIds();
      expect(storyIds.length).to.equal(1);
      expect(storyIds[0]).to.equal(0n);
      
      // Verify story is retrievable
      const story = await storyChain.getStory(0);
      expect(story.title).to.equal("Integration Test Story");
      expect(story.creator).to.equal(user1.address);
      expect(story.isActive).to.be.true;
      
      // Verify first paragraph is in story's paragraphIds
      expect(story.paragraphIds.length).to.equal(1);
      expect(story.paragraphIds[0]).to.equal(0n);
      
      // Verify first paragraph details
      const paragraph = await storyChain.getParagraph(0);
      expect(paragraph.content).to.equal("This is the first paragraph");
      expect(paragraph.isAccepted).to.be.true;
      expect(paragraph.author).to.equal(user1.address);
    });

    it("should handle multiple stories from different users", async function () {
      const { storyChain, user1, user2, user3 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Story 1", "Content 1");
      await storyChain.connect(user2).createStory("Story 2", "Content 2");
      await storyChain.connect(user3).createStory("Story 3", "Content 3");
      
      const storyIds = await storyChain.getAllStoryIds();
      expect(storyIds.length).to.equal(3);
      
      // Verify each story
      for (let i = 0; i < 3; i++) {
        const story = await storyChain.getStory(i);
        expect(story.title).to.equal(`Story ${i + 1}`);
        expect(story.isActive).to.be.true;
      }
    });
  });

  describe("Multi-User Contribution Workflow", function () {
    it("should handle complete multi-user workflow with voting and reputation", async function () {
      const { storyChain, user1, user2, user3, user4, user5 } = await loadFixture(deployStoryChainFixture);
      
      // User 1 creates story
      await storyChain.connect(user1).createStory("Collaborative Story", "Once upon a time...");
      
      // Verify User 1 reputation increased by 5
      expect(await storyChain.userReputation(user1.address)).to.equal(5);
      
      // User 2 adds paragraph
      await storyChain.connect(user2).addParagraph(0, 0, "There was a brave knight.");
      
      // Verify paragraph is pending
      let paragraph = await storyChain.getParagraph(1);
      expect(paragraph.isAccepted).to.be.false;
      expect(paragraph.votes).to.equal(1);
      
      // Users 3, 4, 5 vote for paragraph
      await storyChain.connect(user3).voteForParagraph(1);
      await storyChain.connect(user4).voteForParagraph(1);
      
      // After 3 votes, paragraph should be accepted
      paragraph = await storyChain.getParagraph(1);
      expect(paragraph.isAccepted).to.be.true;
      expect(paragraph.votes).to.equal(3);
      
      // Verify User 2 reputation increased by 3
      expect(await storyChain.userReputation(user2.address)).to.equal(3);
      
      // Verify paragraph was added to story
      const story = await storyChain.getStory(0);
      expect(story.paragraphIds.length).to.equal(2);
      expect(story.paragraphIds[1]).to.equal(1n);
      
      // Verify all reputation values
      expect(await storyChain.userReputation(user1.address)).to.equal(5);
      expect(await storyChain.userReputation(user2.address)).to.equal(3);
      expect(await storyChain.userReputation(user3.address)).to.equal(0);
      expect(await storyChain.userReputation(user4.address)).to.equal(0);
    });

    it("should handle multiple paragraphs being accepted", async function () {
      const { storyChain, user1, user2, user3, user4, user5 } = await loadFixture(deployStoryChainFixture);
      
      // Create story
      await storyChain.connect(user1).createStory("Multi-Paragraph Story", "Beginning");
      
      // Add and accept first paragraph
      await storyChain.connect(user2).addParagraph(0, 0, "Middle part 1");
      await storyChain.connect(user3).voteForParagraph(1);
      await storyChain.connect(user4).voteForParagraph(1);
      
      // Add and accept second paragraph
      await storyChain.connect(user3).addParagraph(0, 0, "Middle part 2");
      await storyChain.connect(user2).voteForParagraph(2);
      await storyChain.connect(user4).voteForParagraph(2);
      
      // Verify both paragraphs are accepted
      const story = await storyChain.getStory(0);
      expect(story.paragraphIds.length).to.equal(3); // Initial + 2 accepted
      
      // Verify reputation updates
      expect(await storyChain.userReputation(user1.address)).to.equal(5); // Story creator
      expect(await storyChain.userReputation(user2.address)).to.equal(3); // First paragraph author
      expect(await storyChain.userReputation(user3.address)).to.equal(3); // Second paragraph author
    });
  });


  describe("Pending Paragraph Management", function () {
    it("should correctly manage pending paragraphs list", async function () {
      const { storyChain, user1, user2, user3, user4, user5 } = await loadFixture(deployStoryChainFixture);
      
      // Create story
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      
      // Add multiple pending paragraphs
      await storyChain.connect(user2).addParagraph(0, 0, "Pending 1");
      await storyChain.connect(user3).addParagraph(0, 0, "Pending 2");
      await storyChain.connect(user4).addParagraph(0, 0, "Pending 3");
      
      // Query pending paragraphs
      let pendingIds = await storyChain.getPendingParagraphs(0);
      expect(pendingIds.length).to.equal(3);
      expect(pendingIds[0]).to.equal(1n);
      expect(pendingIds[1]).to.equal(2n);
      expect(pendingIds[2]).to.equal(3n);
      
      // Accept one paragraph (paragraph 2)
      await storyChain.connect(user1).voteForParagraph(2);
      await storyChain.connect(user5).voteForParagraph(2);
      
      // Query again - should have 2 pending
      pendingIds = await storyChain.getPendingParagraphs(0);
      expect(pendingIds.length).to.equal(2);
      expect(pendingIds[0]).to.equal(1n);
      expect(pendingIds[1]).to.equal(3n);
      
      // Accept another paragraph (paragraph 1)
      await storyChain.connect(user3).voteForParagraph(1);
      await storyChain.connect(user4).voteForParagraph(1);
      
      // Query again - should have 1 pending
      pendingIds = await storyChain.getPendingParagraphs(0);
      expect(pendingIds.length).to.equal(1);
      expect(pendingIds[0]).to.equal(3n);
      
      // Verify accepted paragraphs are in story
      const story = await storyChain.getStory(0);
      expect(story.paragraphIds.length).to.equal(3); // Initial + 2 accepted
    });
  });

  describe("Paragraph Ordering", function () {
    it("should maintain correct order in paragraphIds array", async function () {
      const { storyChain, user1, user2, user3, user4, user5 } = await loadFixture(deployStoryChainFixture);
      
      // Create story
      await storyChain.connect(user1).createStory("Ordered Story", "Start");
      
      // Add multiple paragraphs
      await storyChain.connect(user2).addParagraph(0, 0, "Second");
      await storyChain.connect(user3).addParagraph(0, 0, "Third");
      await storyChain.connect(user4).addParagraph(0, 0, "Fourth");
      
      // Accept them in order: 1, 2, 3
      await storyChain.connect(user1).voteForParagraph(1);
      await storyChain.connect(user5).voteForParagraph(1);
      
      await storyChain.connect(user1).voteForParagraph(2);
      await storyChain.connect(user5).voteForParagraph(2);
      
      await storyChain.connect(user1).voteForParagraph(3);
      await storyChain.connect(user5).voteForParagraph(3);
      
      // Verify order is maintained
      const story = await storyChain.getStory(0);
      expect(story.paragraphIds.length).to.equal(4);
      expect(story.paragraphIds[0]).to.equal(0n); // Initial
      expect(story.paragraphIds[1]).to.equal(1n); // First accepted
      expect(story.paragraphIds[2]).to.equal(2n); // Second accepted
      expect(story.paragraphIds[3]).to.equal(3n); // Third accepted
    });

    it("should maintain order even when accepted out of sequence", async function () {
      const { storyChain, user1, user2, user3, user4, user5 } = await loadFixture(deployStoryChainFixture);
      
      // Create story
      await storyChain.connect(user1).createStory("Out of Order Story", "Start");
      
      // Add multiple paragraphs
      await storyChain.connect(user2).addParagraph(0, 0, "Para 1");
      await storyChain.connect(user3).addParagraph(0, 0, "Para 2");
      await storyChain.connect(user4).addParagraph(0, 0, "Para 3");
      
      // Accept them out of order: 3, 1, 2
      await storyChain.connect(user1).voteForParagraph(3);
      await storyChain.connect(user5).voteForParagraph(3);
      
      await storyChain.connect(user1).voteForParagraph(1);
      await storyChain.connect(user5).voteForParagraph(1);
      
      await storyChain.connect(user1).voteForParagraph(2);
      await storyChain.connect(user5).voteForParagraph(2);
      
      // Verify order reflects acceptance order (not creation order)
      const story = await storyChain.getStory(0);
      expect(story.paragraphIds.length).to.equal(4);
      expect(story.paragraphIds[0]).to.equal(0n); // Initial
      expect(story.paragraphIds[1]).to.equal(3n); // First accepted (para 3)
      expect(story.paragraphIds[2]).to.equal(1n); // Second accepted (para 1)
      expect(story.paragraphIds[3]).to.equal(2n); // Third accepted (para 2)
    });
  });
});
