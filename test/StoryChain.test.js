const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { deployStoryChainFixture, createStory, castVotes } = require("./helpers/fixtures");
const { expectEvent } = require("./helpers/assertions");

describe("StoryChain Contract", function () {
  
  describe("Story Creation", function () {
    it("should create a story with valid inputs", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      const title = "My First Story";
      const content = "Once upon a time...";
      
      await storyChain.connect(user1).createStory(title, content);
      
      const story = await storyChain.getStory(0);
      expect(story.title).to.equal(title);
      expect(story.creator).to.equal(user1.address);
      expect(story.isActive).to.be.true;
    });

    it("should increment story counter correctly", async function () {
      const { storyChain, user1, user2 } = await loadFixture(deployStoryChainFixture);
      
      const initialCounter = await storyChain.storyCounter();
      expect(initialCounter).to.equal(0);
      
      await storyChain.connect(user1).createStory("Story 1", "Content 1");
      expect(await storyChain.storyCounter()).to.equal(1);
      
      await storyChain.connect(user2).createStory("Story 2", "Content 2");
      expect(await storyChain.storyCounter()).to.equal(2);
    });

    it("should mark first paragraph as accepted", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      
      const paragraph = await storyChain.getParagraph(0);
      expect(paragraph.isAccepted).to.be.true;
      expect(paragraph.content).to.equal("First paragraph");
      expect(paragraph.author).to.equal(user1.address);
      expect(paragraph.votes).to.equal(1);
    });

    it("should increase creator reputation by 5", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      const initialReputation = await storyChain.userReputation(user1.address);
      expect(initialReputation).to.equal(0);
      
      await storyChain.connect(user1).createStory("Test Story", "Content");
      
      const finalReputation = await storyChain.userReputation(user1.address);
      expect(finalReputation).to.equal(5);
    });

    it("should emit StoryCreated event", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      const tx = await storyChain.connect(user1).createStory("Test Story", "Content");
      const receipt = await tx.wait();
      
      const event = expectEvent(receipt, storyChain, "StoryCreated", {
        storyId: 0n,
        title: "Test Story",
        creator: user1.address
      });
      
      expect(event).to.exist;
    });

    it("should add first paragraph to story's paragraphIds", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      
      const story = await storyChain.getStory(0);
      expect(story.paragraphIds.length).to.equal(1);
      expect(story.paragraphIds[0]).to.equal(0n);
    });
  });

  describe("Paragraph Addition", function () {
    it("should add paragraph to active story", async function () {
      const { storyChain, user1, user2 } = await loadFixture(deployStoryChainFixture);
      
      // Create a story first
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      
      // Add a paragraph
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      const paragraph = await storyChain.getParagraph(1);
      expect(paragraph.content).to.equal("Second paragraph");
      expect(paragraph.author).to.equal(user2.address);
      expect(paragraph.storyId).to.equal(0n);
    });

    it("should start paragraph with 1 vote", async function () {
      const { storyChain, user1, user2 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      const paragraph = await storyChain.getParagraph(1);
      expect(paragraph.votes).to.equal(1);
    });

    it("should mark paragraph as pending", async function () {
      const { storyChain, user1, user2 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      const paragraph = await storyChain.getParagraph(1);
      expect(paragraph.isAccepted).to.be.false;
    });

    it("should emit ParagraphAdded event", async function () {
      const { storyChain, user1, user2 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      
      const tx = await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      const receipt = await tx.wait();
      
      const event = expectEvent(receipt, storyChain, "ParagraphAdded", {
        paragraphId: 1n,
        storyId: 0n,
        author: user2.address
      });
      
      expect(event).to.exist;
    });

    it("should reject adding paragraph to inactive story", async function () {
      const { storyChain, user1, user2 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      
      // Manually set story to inactive (this would require owner access or a deactivate function)
      // For now, we'll test with a non-existent story which has isActive = false by default
      
      await expect(
        storyChain.connect(user2).addParagraph(999, 0, "Second paragraph")
      ).to.be.revertedWith("Story is not active");
    });

    it("should set correct parent ID", async function () {
      const { storyChain, user1, user2 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      const paragraph = await storyChain.getParagraph(1);
      expect(paragraph.parentId).to.equal(0n);
    });
  });

  describe("Voting Mechanism", function () {
    it("should allow voting for pending paragraphs", async function () {
      const { storyChain, user1, user2, user3 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      await storyChain.connect(user3).voteForParagraph(1);
      
      const paragraph = await storyChain.getParagraph(1);
      expect(paragraph.votes).to.equal(2); // 1 initial + 1 vote
    });

    it("should increment vote count correctly", async function () {
      const { storyChain, user1, user2, user3, user4 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      let paragraph = await storyChain.getParagraph(1);
      expect(paragraph.votes).to.equal(1);
      
      await storyChain.connect(user3).voteForParagraph(1);
      paragraph = await storyChain.getParagraph(1);
      expect(paragraph.votes).to.equal(2);
      
      await storyChain.connect(user4).voteForParagraph(1);
      paragraph = await storyChain.getParagraph(1);
      expect(paragraph.votes).to.equal(3);
    });

    it("should accept paragraph at 3-vote threshold", async function () {
      const { storyChain, user1, user2, user3, user4 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      // Cast 2 more votes to reach threshold (already has 1)
      await storyChain.connect(user3).voteForParagraph(1);
      await storyChain.connect(user4).voteForParagraph(1);
      
      const paragraph = await storyChain.getParagraph(1);
      expect(paragraph.isAccepted).to.be.true;
      expect(paragraph.votes).to.equal(3);
    });

    it("should increase author reputation by 3 on acceptance", async function () {
      const { storyChain, user1, user2, user3, user4 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      const initialReputation = await storyChain.userReputation(user2.address);
      expect(initialReputation).to.equal(0);
      
      // Cast votes to accept
      await storyChain.connect(user3).voteForParagraph(1);
      await storyChain.connect(user4).voteForParagraph(1);
      
      const finalReputation = await storyChain.userReputation(user2.address);
      expect(finalReputation).to.equal(3);
    });

    it("should reject voting for accepted paragraph", async function () {
      const { storyChain, user1, user2, user3, user4, user5 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      // Accept the paragraph
      await storyChain.connect(user3).voteForParagraph(1);
      await storyChain.connect(user4).voteForParagraph(1);
      
      // Try to vote again
      await expect(
        storyChain.connect(user5).voteForParagraph(1)
      ).to.be.revertedWith("Paragraph is already accepted");
    });

    it("should emit VoteCasted event", async function () {
      const { storyChain, user1, user2, user3 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      const tx = await storyChain.connect(user3).voteForParagraph(1);
      const receipt = await tx.wait();
      
      const event = expectEvent(receipt, storyChain, "VoteCasted", {
        paragraphId: 1n,
        voter: user3.address
      });
      
      expect(event).to.exist;
    });

    it("should emit ParagraphAccepted event on acceptance", async function () {
      const { storyChain, user1, user2, user3, user4 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      await storyChain.connect(user3).voteForParagraph(1);
      
      // This vote should trigger acceptance
      const tx = await storyChain.connect(user4).voteForParagraph(1);
      const receipt = await tx.wait();
      
      const event = expectEvent(receipt, storyChain, "ParagraphAccepted", {
        paragraphId: 1n,
        storyId: 0n
      });
      
      expect(event).to.exist;
    });

    it("should add accepted paragraph to story's paragraphIds", async function () {
      const { storyChain, user1, user2, user3, user4 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      let story = await storyChain.getStory(0);
      expect(story.paragraphIds.length).to.equal(1); // Only first paragraph
      
      // Accept the paragraph
      await storyChain.connect(user3).voteForParagraph(1);
      await storyChain.connect(user4).voteForParagraph(1);
      
      story = await storyChain.getStory(0);
      expect(story.paragraphIds.length).to.equal(2);
      expect(story.paragraphIds[1]).to.equal(1n);
    });
  });

  describe("Query Functions", function () {
    it("should return correct story data with getStory", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      
      const story = await storyChain.getStory(0);
      expect(story.id).to.equal(0n);
      expect(story.title).to.equal("Test Story");
      expect(story.creator).to.equal(user1.address);
      expect(story.isActive).to.be.true;
      expect(story.paragraphIds.length).to.equal(1);
    });

    it("should return correct paragraph data with getParagraph", async function () {
      const { storyChain, user1, user2 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Second paragraph");
      
      const paragraph = await storyChain.getParagraph(1);
      expect(paragraph.id).to.equal(1n);
      expect(paragraph.author).to.equal(user2.address);
      expect(paragraph.content).to.equal("Second paragraph");
      expect(paragraph.storyId).to.equal(0n);
      expect(paragraph.parentId).to.equal(0n);
      expect(paragraph.votes).to.equal(1);
      expect(paragraph.isAccepted).to.be.false;
    });

    it("should return all story IDs with getAllStoryIds", async function () {
      const { storyChain, user1, user2, user3 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Story 1", "Content 1");
      await storyChain.connect(user2).createStory("Story 2", "Content 2");
      await storyChain.connect(user3).createStory("Story 3", "Content 3");
      
      const storyIds = await storyChain.getAllStoryIds();
      expect(storyIds.length).to.equal(3);
      expect(storyIds[0]).to.equal(0n);
      expect(storyIds[1]).to.equal(1n);
      expect(storyIds[2]).to.equal(2n);
    });

    it("should filter pending paragraphs correctly with getPendingParagraphs", async function () {
      const { storyChain, user1, user2, user3, user4, user5 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Pending 1");
      await storyChain.connect(user3).addParagraph(0, 0, "Pending 2");
      await storyChain.connect(user4).addParagraph(0, 0, "Will be accepted");
      
      // Accept paragraph 3
      await storyChain.connect(user1).voteForParagraph(3);
      await storyChain.connect(user2).voteForParagraph(3);
      
      const pendingIds = await storyChain.getPendingParagraphs(0);
      expect(pendingIds.length).to.equal(2);
      expect(pendingIds[0]).to.equal(1n);
      expect(pendingIds[1]).to.equal(2n);
    });

    it("should return empty array for story with no pending paragraphs", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      
      const pendingIds = await storyChain.getPendingParagraphs(0);
      expect(pendingIds.length).to.equal(0);
    });

    it("should handle querying non-existent story ID", async function () {
      const { storyChain } = await loadFixture(deployStoryChainFixture);
      
      const story = await storyChain.getStory(999);
      expect(story.id).to.equal(0n);
      expect(story.title).to.equal("");
      expect(story.creator).to.equal(ethers.ZeroAddress);
      expect(story.isActive).to.be.false;
    });

    it("should handle querying non-existent paragraph ID", async function () {
      const { storyChain } = await loadFixture(deployStoryChainFixture);
      
      const paragraph = await storyChain.getParagraph(999);
      expect(paragraph.id).to.equal(0n);
      expect(paragraph.author).to.equal(ethers.ZeroAddress);
      expect(paragraph.content).to.equal("");
      expect(paragraph.isAccepted).to.be.false;
    });
  });

  describe("Edge Cases", function () {
    it("should handle empty title and content", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      // Contract accepts empty strings - validation should be at UI level
      await storyChain.connect(user1).createStory("", "");
      
      const story = await storyChain.getStory(0);
      expect(story.title).to.equal("");
      
      const paragraph = await storyChain.getParagraph(0);
      expect(paragraph.content).to.equal("");
    });

    it("should reject adding paragraph with non-accepted parent ID", async function () {
      const { storyChain, user1, user2, user3 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Pending paragraph");
      
      // Try to add paragraph with pending parent (ID 1)
      await expect(
        storyChain.connect(user3).addParagraph(0, 1, "Child of pending")
      ).to.be.revertedWith("Parent paragraph must be accepted");
    });

    it("should handle voting for non-existent paragraph gracefully", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      // Voting for non-existent paragraph won't revert but won't do anything meaningful
      // The paragraph will have default values (isAccepted = false)
      await storyChain.connect(user1).voteForParagraph(999);
      
      const paragraph = await storyChain.getParagraph(999);
      expect(paragraph.votes).to.equal(1); // Vote was counted
    });

    it("should allow multiple stories from same user", async function () {
      const { storyChain, user1 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Story 1", "Content 1");
      await storyChain.connect(user1).createStory("Story 2", "Content 2");
      await storyChain.connect(user1).createStory("Story 3", "Content 3");
      
      expect(await storyChain.storyCounter()).to.equal(3);
      expect(await storyChain.userReputation(user1.address)).to.equal(15); // 5 * 3
    });

    it("should handle multiple pending paragraphs for same story", async function () {
      const { storyChain, user1, user2, user3, user4 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Test Story", "First paragraph");
      await storyChain.connect(user2).addParagraph(0, 0, "Pending 1");
      await storyChain.connect(user3).addParagraph(0, 0, "Pending 2");
      await storyChain.connect(user4).addParagraph(0, 0, "Pending 3");
      
      const pendingIds = await storyChain.getPendingParagraphs(0);
      expect(pendingIds.length).to.equal(3);
    });

    it("should maintain separate reputation for different users", async function () {
      const { storyChain, user1, user2, user3, user4 } = await loadFixture(deployStoryChainFixture);
      
      await storyChain.connect(user1).createStory("Story 1", "Content 1");
      await storyChain.connect(user2).createStory("Story 2", "Content 2");
      
      await storyChain.connect(user3).addParagraph(0, 0, "Paragraph");
      await storyChain.connect(user1).voteForParagraph(2);
      await storyChain.connect(user2).voteForParagraph(2);
      
      expect(await storyChain.userReputation(user1.address)).to.equal(5);
      expect(await storyChain.userReputation(user2.address)).to.equal(5);
      expect(await storyChain.userReputation(user3.address)).to.equal(3);
    });
  });
});
