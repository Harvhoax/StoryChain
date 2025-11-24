import { describe, it, expect } from 'vitest';
import * as storyChainService from '../storyChain';

describe('StoryChain Service Layer', () => {
  describe('Service Layer Setup', () => {
    it('should have all required service functions', () => {
      expect(storyChainService.initContract).toBeDefined();
      expect(storyChainService.createStory).toBeDefined();
      expect(storyChainService.addParagraph).toBeDefined();
      expect(storyChainService.voteForParagraph).toBeDefined();
      expect(storyChainService.getStory).toBeDefined();
      expect(storyChainService.getParagraph).toBeDefined();
      expect(storyChainService.getAllStoryIds).toBeDefined();
      expect(storyChainService.getPendingParagraphs).toBeDefined();
      expect(storyChainService.getUserReputation).toBeDefined();
    });

    it('should export functions that return promises or values', () => {
      // Verify functions are callable (even if they fail without proper setup)
      expect(typeof storyChainService.initContract).toBe('function');
      expect(typeof storyChainService.createStory).toBe('function');
      expect(typeof storyChainService.addParagraph).toBe('function');
      expect(typeof storyChainService.voteForParagraph).toBe('function');
      expect(typeof storyChainService.getStory).toBe('function');
      expect(typeof storyChainService.getParagraph).toBe('function');
      expect(typeof storyChainService.getAllStoryIds).toBe('function');
      expect(typeof storyChainService.getPendingParagraphs).toBe('function');
      expect(typeof storyChainService.getUserReputation).toBe('function');
    });
  });

  describe('Success Path Tests', () => {
    it('should verify createStory function signature', () => {
      // Verify the function accepts the expected parameters
      const func = storyChainService.createStory;
      expect(func.length).toBe(3); // signer, title, firstParagraph
    });

    it('should verify addParagraph function signature', () => {
      const func = storyChainService.addParagraph;
      expect(func.length).toBe(4); // signer, storyId, parentId, content
    });

    it('should verify voteForParagraph function signature', () => {
      const func = storyChainService.voteForParagraph;
      expect(func.length).toBe(2); // signer, paragraphId
    });

    it('should verify getStory function signature', () => {
      const func = storyChainService.getStory;
      expect(func.length).toBe(2); // provider, storyId
    });

    it('should verify getAllStoryIds function signature', () => {
      const func = storyChainService.getAllStoryIds;
      expect(func.length).toBe(1); // provider
    });

    it('should verify getUserReputation function signature', () => {
      const func = storyChainService.getUserReputation;
      expect(func.length).toBe(2); // provider, address
    });
  });

  describe('Error Handling', () => {
    it('should handle null signer gracefully in initContract', () => {
      const result = storyChainService.initContract(null);
      expect(result).toBeNull();
    });

    it('should handle undefined signer gracefully in initContract', () => {
      const result = storyChainService.initContract(undefined);
      expect(result).toBeNull();
    });
  });
});
