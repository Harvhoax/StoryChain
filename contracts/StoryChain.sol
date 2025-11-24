// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract StoryChain is Ownable, ReentrancyGuard {
    struct Paragraph {
        uint256 id;
        address author;
        string content;
        uint256 timestamp;
        uint256 storyId;
        uint256 parentId;
        uint256 votes;
        bool isAccepted;
    }

    struct Story {
        uint256 id;
        string title;
        uint256 createdAt;
        address creator;
        uint256[] paragraphIds;
        bool isActive;
    }

    mapping(uint256 => Story) public stories;
    mapping(uint256 => Paragraph) public paragraphs;
    mapping(address => uint256) public userReputation;

    uint256 public storyCounter;
    uint256 public paragraphCounter;
    uint256 public constant VOTES_TO_ACCEPT = 3;

    event StoryCreated(uint256 storyId, string title, address creator);
    event ParagraphAdded(uint256 paragraphId, uint256 storyId, address author);
    event VoteCasted(uint256 paragraphId, address voter);
    event ParagraphAccepted(uint256 paragraphId, uint256 storyId);

    constructor() Ownable(msg.sender) {}

    function createStory(string memory _title, string memory _firstParagraph) public {
        uint256 newStoryId = storyCounter++;
        uint256 newParagraphId = paragraphCounter++;

        stories[newStoryId] = Story({
            id: newStoryId,
            title: _title,
            createdAt: block.timestamp,
            creator: msg.sender,
            paragraphIds: new uint256[](0),
            isActive: true
        });

        paragraphs[newParagraphId] = Paragraph({
            id: newParagraphId,
            author: msg.sender,
            content: _firstParagraph,
            timestamp: block.timestamp,
            storyId: newStoryId,
            parentId: 0,
            votes: 1,
            isAccepted: true
        });

        stories[newStoryId].paragraphIds.push(newParagraphId);
        userReputation[msg.sender] += 5;

        emit StoryCreated(newStoryId, _title, msg.sender);
        emit ParagraphAdded(newParagraphId, newStoryId, msg.sender);
    }

    function addParagraph(uint256 _storyId, uint256 _parentId, string memory _content) public {
        require(stories[_storyId].isActive, "Story is not active");
        require(_parentId == 0 || paragraphs[_parentId].isAccepted, "Parent paragraph must be accepted");

        uint256 newParagraphId = paragraphCounter++;

        paragraphs[newParagraphId] = Paragraph({
            id: newParagraphId,
            author: msg.sender,
            content: _content,
            timestamp: block.timestamp,
            storyId: _storyId,
            parentId: _parentId,
            votes: 1,
            isAccepted: false
        });

        emit ParagraphAdded(newParagraphId, _storyId, msg.sender);
    }

    function voteForParagraph(uint256 _paragraphId) public {
        require(!paragraphs[_paragraphId].isAccepted, "Paragraph is already accepted");

        paragraphs[_paragraphId].votes++;
        emit VoteCasted(_paragraphId, msg.sender);

        if (paragraphs[_paragraphId].votes >= VOTES_TO_ACCEPT) {
            paragraphs[_paragraphId].isAccepted = true;
            stories[paragraphs[_paragraphId].storyId].paragraphIds.push(_paragraphId);
            userReputation[paragraphs[_paragraphId].author] += 3;
            emit ParagraphAccepted(_paragraphId, paragraphs[_paragraphId].storyId);
        }
    }

    function getStory(uint256 _storyId) public view returns (Story memory) {
        return stories[_storyId];
    }

    function getParagraph(uint256 _paragraphId) public view returns (Paragraph memory) {
        return paragraphs[_paragraphId];
    }

    function getAllStoryIds() public view returns (uint256[] memory) {
        uint256[] memory allIds = new uint256[](storyCounter);
        for (uint256 i = 0; i < storyCounter; i++) {
            allIds[i] = i;
        }
        return allIds;
    }

    function getPendingParagraphs(uint256 _storyId) public view returns (uint256[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < paragraphCounter; i++) {
            if (paragraphs[i].storyId == _storyId && !paragraphs[i].isAccepted) {
                count++;
            }
        }

        uint256[] memory pending = new uint256[](count);
        uint256 index = 0;
        for (uint256 i = 0; i < paragraphCounter; i++) {
            if (paragraphs[i].storyId == _storyId && !paragraphs[i].isAccepted) {
                pending[index] = i;
                index++;
            }
        }
        return pending;
    }
}
