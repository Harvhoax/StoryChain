import { ethers } from 'ethers';
import contractData from '../contract.json';

let contract = null;

export const initContract = (signer) => {
  if (!signer) return null;
  contract = new ethers.Contract(contractData.address, contractData.abi, signer);
  return contract;
};

export const createStory = async (signer, title, firstParagraph) => {
  try {
    const storyContract = initContract(signer);
    const tx = await storyContract.createStory(title, firstParagraph);
    await tx.wait();
    return { success: true, tx };
  } catch (error) {
    console.error("Error creating story:", error);
    return { success: false, error: error.message };
  }
};

export const addParagraph = async (signer, storyId, parentId, content) => {
  try {
    const storyContract = initContract(signer);
    const tx = await storyContract.addParagraph(storyId, parentId, content);
    await tx.wait();
    return { success: true, tx };
  } catch (error) {
    console.error("Error adding paragraph:", error);
    return { success: false, error: error.message };
  }
};

export const voteForParagraph = async (signer, paragraphId) => {
  try {
    const storyContract = initContract(signer);
    const tx = await storyContract.voteForParagraph(paragraphId);
    await tx.wait();
    return { success: true, tx };
  } catch (error) {
    console.error("Error voting:", error);
    return { success: false, error: error.message };
  }
};

export const getStory = async (provider, storyId) => {
  try {
    const storyContract = new ethers.Contract(contractData.address, contractData.abi, provider);
    const story = await storyContract.getStory(storyId);
    return story;
  } catch (error) {
    console.error("Error getting story:", error);
    return null;
  }
};

export const getParagraph = async (provider, paragraphId) => {
  try {
    const storyContract = new ethers.Contract(contractData.address, contractData.abi, provider);
    const paragraph = await storyContract.getParagraph(paragraphId);
    return paragraph;
  } catch (error) {
    console.error("Error getting paragraph:", error);
    return null;
  }
};

export const getAllStoryIds = async (provider) => {
  try {
    const storyContract = new ethers.Contract(contractData.address, contractData.abi, provider);
    const ids = await storyContract.getAllStoryIds();
    return ids;
  } catch (error) {
    console.error("Error getting story IDs:", error);
    return [];
  }
};

export const getPendingParagraphs = async (provider, storyId) => {
  try {
    const storyContract = new ethers.Contract(contractData.address, contractData.abi, provider);
    const pendingIds = await storyContract.getPendingParagraphs(storyId);
    return pendingIds;
  } catch (error) {
    console.error("Error getting pending paragraphs:", error);
    return [];
  }
};

export const getUserReputation = async (provider, address) => {
  try {
    const storyContract = new ethers.Contract(contractData.address, contractData.abi, provider);
    const reputation = await storyContract.userReputation(address);
    return Number(reputation);
  } catch (error) {
    console.error("Error getting reputation:", error);
    return 0;
  }
};
