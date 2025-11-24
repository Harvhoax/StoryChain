# Design Document: Testing & Quality Assurance

## Overview

This design establishes a comprehensive testing strategy for the Blockchain Story Chain dApp, covering smart contract testing, frontend service layer testing, and integration testing. The testing framework will use Hardhat for smart contract tests with Chai assertions, and fast-check for property-based testing to verify universal correctness properties across many inputs.

The testing approach follows a dual strategy:
- **Unit tests** verify specific examples, edge cases, and error conditions
- **Property-based tests** verify universal properties that should hold across all valid inputs

This combination ensures both concrete bug detection and general correctness verification.

## Architecture

### Testing Layers

```
┌─────────────────────────────────────────┐
│     Integration Tests                   │
│  (End-to-end user workflows)            │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│   Frontend Service Layer Tests          │
│   (storyChain.js wrapper functions)     │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│   Smart Contract Tests                  │
│   (StoryChain.sol core logic)           │
└─────────────────────────────────────────┘
```

### Test Framework Stack

- **Hardhat**: Ethereum development environment with built-in testing support
- **Chai**: Assertion library for readable test expectations
- **Ethers.js**: Library for blockchain interactions in tests
- **fast-check**: Property-based testing library for JavaScript/TypeScript
- **Hardhat Network**: Local blockchain for deterministic testing

## Components and Interfaces

### Smart Contract Test Suite

**Location**: `test/StoryChain.test.js`

**Key Test Categories**:
- Story creation tests
- Paragraph submission tests
- Voting mechanism tests
- Reputation system tests
- Access control and validation tests
- Event emission tests

**Test Utilities**:
```javascript
// Deployment fixture
async function deployStoryChainFixture() {
  const [owner, user1, user2, user3] = await ethers.getSigners();
  const StoryChain = await ethers.getContractFactory("StoryChain");
  const storyChain = await StoryChain.deploy();
  return { storyChain, owner, user1, user2, user3 };
}

// Helper to create a story
async function createTestStory(contract, signer, title, content) {
  const tx = await contract.connect(signer).createStory(title, content);
  await tx.wait();
  return 0; // First story ID
}

// Helper to cast votes from multiple accounts
async function castVotes(contract, paragraphId, voters) {
  for (const voter of voters) {
    await contract.connect(voter).voteForParagraph(paragraphId);
  }
}
```

### Property-Based Test Suite

**Location**: `test/StoryChain.properties.test.js`

**Generator Functions**:
```javascript
// Generate random story titles
const titleArbitrary = fc.string({ minLength: 1, maxLength: 100 });

// Generate random paragraph content
const contentArbitrary = fc.string({ minLength: 1, maxLength: 1000 });

// Generate random vote counts
const voteCountArbitrary = fc.integer({ min: 1, max: 10 });
```

### Frontend Service Tests

**Location**: `frontend/src/services/__tests__/storyChain.test.js`

**Mock Strategy**:
- Mock Ethers.js contract instances
- Mock transaction responses
- Test error handling paths
- Verify correct parameter passing

## Data Models

### Test Data Structures

**Story Test Data**:
```javascript
{
  title: "Test Story Title",
  firstParagraph: "This is the opening paragraph of the test story.",
  expectedCreator: "0x...",
  expectedId: 0
}
```

**Paragraph Test Data**:
```javascript
{
  storyId: 0,
  parentId: 0,
  content: "This is a test paragraph contribution.",
  author: "0x...",
  expectedVotes: 1
}
```

**Vote Test Data**:
```javascript
{
  paragraphId: 1,
  voters: ["0x...", "0x...", "0x..."],
  expectedFinalVotes: 4, // 1 initial + 3 votes
  shouldBeAccepted: true
}
```

## Correctness Properties


*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Smart Contract Properties

**Property 1: Story creation initializes correctly**

*For any* valid title and content strings, when a user creates a story, the contract should create a new story with a unique ID, set the creator address correctly, mark the first paragraph as accepted with the creator as author, increment the story counter by 1, increment the paragraph counter by 1, and increase the creator's reputation by 5.

**Validates: Requirements 1.1, 2.1, 2.4**

**Property 2: Paragraph addition creates pending state**

*For any* active story and valid paragraph content, when a user adds a paragraph, the contract should create a new paragraph with 1 initial vote, mark it as not accepted, set the correct story ID and author, and emit a ParagraphAdded event.

**Validates: Requirements 1.2**

**Property 3: Vote threshold triggers acceptance**

*For any* pending paragraph, when it receives its third vote (reaching VOTES_TO_ACCEPT), the contract should mark it as accepted, add its ID to the story's paragraphIds array, increment the author's reputation by 3, and emit a ParagraphAccepted event.

**Validates: Requirements 1.3**

**Property 4: Vote counts are monotonically increasing**

*For any* paragraph and any sequence of votes, the vote count should only increase and never decrease, ensuring votes are cumulative and permanent.

**Validates: Requirements 2.2**

**Property 5: Reputation is monotonically increasing**

*For any* user address, the reputation value should only increase over time as stories are created and paragraphs are accepted, never decreasing.

**Validates: Requirements 2.3**

**Property 6: Paragraph acceptance is idempotent**

*For any* paragraph that reaches the vote threshold, the transition from pending to accepted should occur exactly once, and subsequent votes should not trigger additional acceptance events or reputation increases.

**Validates: Requirements 2.5**

**Property 7: Pending paragraph filtering is accurate**

*For any* story ID, the getPendingParagraphs function should return only paragraph IDs where isAccepted is false and storyId matches, excluding all accepted paragraphs.

**Validates: Requirements 4.3**

**Property 8: Paragraph order is preserved**

*For any* story, the order of paragraph IDs in the paragraphIds array should match the chronological order in which paragraphs were accepted, maintaining narrative sequence.

**Validates: Requirements 4.4**

### Frontend Service Layer Properties

**Property 9: Service layer success responses are consistent**

*For any* valid contract interaction (createStory, addParagraph, voteForParagraph), when the transaction succeeds, the service layer should return an object with success: true and a tx property containing transaction details.

**Validates: Requirements 3.1, 3.2, 3.3**

**Property 10: Service layer read operations return complete data**

*For any* valid story ID, when getStory is called, the returned object should contain all required fields: id, title, createdAt, creator, paragraphIds, and isActive.

**Validates: Requirements 3.4**

## Error Handling

### Contract-Level Error Handling

**Invalid Story State**:
- Attempting to add paragraphs to inactive stories should revert with "Story is not active"
- The contract should validate story existence before operations

**Invalid Voting**:
- Voting for already accepted paragraphs should revert with "Paragraph is already accepted"
- The contract should check acceptance status before processing votes

**Invalid Parent References**:
- Adding paragraphs with non-existent or non-accepted parent IDs should revert
- The contract should validate parent paragraph state

### Service Layer Error Handling

**Transaction Failures**:
```javascript
try {
  const tx = await contract.someFunction();
  await tx.wait();
  return { success: true, tx };
} catch (error) {
  console.error("Error:", error);
  return { success: false, error: error.message };
}
```

**Network Errors**:
- Handle provider connection failures
- Return meaningful error messages to the UI
- Log errors for debugging

**Contract Errors**:
- Catch revert reasons from the contract
- Parse error messages for user-friendly display
- Maintain application state consistency

### Edge Cases

**Empty Inputs**:
- Empty title or content strings should be handled at the UI level
- Contract should accept any non-empty string

**Non-Existent IDs**:
- Querying non-existent story IDs returns default struct values
- Querying non-existent paragraph IDs returns default struct values
- Frontend should validate IDs before queries

**Empty Results**:
- getPendingParagraphs returns empty array when no pending paragraphs exist
- getAllStoryIds returns empty array when no stories exist
- Frontend should handle empty arrays gracefully

**Concurrent Operations**:
- Multiple simultaneous votes are handled by blockchain transaction ordering
- Acceptance occurs exactly once when threshold is reached
- No race conditions due to blockchain's sequential nature

## Testing Strategy

### Unit Testing Approach

**Smart Contract Unit Tests** (`test/StoryChain.test.js`):

1. **Story Creation Tests**:
   - Test creating a story with valid inputs
   - Verify story counter increments
   - Verify first paragraph is accepted
   - Verify reputation increase
   - Verify event emission

2. **Paragraph Addition Tests**:
   - Test adding paragraph to active story
   - Test adding paragraph with valid parent
   - Verify initial vote count
   - Verify pending status

3. **Voting Tests**:
   - Test voting for pending paragraphs
   - Test vote count increments
   - Test acceptance at threshold
   - Test reputation increase on acceptance

4. **Edge Case Tests**:
   - Test adding paragraph to inactive story (should fail)
   - Test voting for accepted paragraph (should fail)
   - Test invalid parent ID (should fail)
   - Test querying non-existent IDs
   - Test empty pending paragraphs array

5. **Event Tests**:
   - Verify StoryCreated event emission
   - Verify ParagraphAdded event emission
   - Verify VoteCasted event emission
   - Verify ParagraphAccepted event emission

**Frontend Service Tests** (`frontend/src/services/__tests__/storyChain.test.js`):

1. **Success Path Tests**:
   - Test createStory returns success response
   - Test addParagraph returns success response
   - Test voteForParagraph returns success response
   - Test getStory returns complete data
   - Test getAllStoryIds returns array

2. **Error Handling Tests**:
   - Test contract error returns failure response
   - Test network error handling
   - Test invalid parameter handling

### Property-Based Testing Approach

**Property-Based Test Configuration**:
- Use fast-check library for JavaScript property testing
- Run minimum 100 iterations per property
- Use appropriate generators for each data type
- Tag each test with the property number from this design document

**Test File**: `test/StoryChain.properties.test.js`

**Generators**:
```javascript
// Story title generator (1-100 characters)
const titleGen = fc.string({ minLength: 1, maxLength: 100 });

// Paragraph content generator (1-1000 characters)
const contentGen = fc.string({ minLength: 1, maxLength: 1000 });

// Vote count generator (1-10 votes)
const voteCountGen = fc.integer({ min: 1, max: 10 });

// Story ID generator (0-99)
const storyIdGen = fc.integer({ min: 0, max: 99 });
```

**Property Test Structure**:
```javascript
it('Property N: Description', async () => {
  // Tag: Feature: testing-quality, Property N: Full property text
  await fc.assert(
    fc.asyncProperty(
      generatorArbitrary,
      async (generatedValue) => {
        // Setup
        const { contract, signers } = await setup();
        
        // Execute operation with generated value
        await contract.operation(generatedValue);
        
        // Assert property holds
        expect(result).to.satisfy(propertyCondition);
      }
    ),
    { numRuns: 100 }
  );
});
```

**Property Tests to Implement**:

1. **Property 1**: Generate random titles and content, create stories, verify all initialization invariants
2. **Property 2**: Generate random paragraphs, add them, verify pending state
3. **Property 3**: Generate random paragraphs, cast exactly 3 votes, verify acceptance
4. **Property 4**: Generate random vote sequences, verify monotonicity
5. **Property 5**: Generate random story/paragraph sequences, verify reputation monotonicity
6. **Property 6**: Generate random paragraphs, vote past threshold, verify single acceptance
7. **Property 7**: Generate random stories with mixed pending/accepted paragraphs, verify filtering
8. **Property 8**: Generate random paragraph acceptance sequences, verify order preservation
9. **Property 9**: Generate random valid parameters, verify service layer success responses
10. **Property 10**: Generate random story IDs, verify complete data structure returned

### Integration Testing Approach

**Integration Test File**: `test/Integration.test.js`

**Test Scenarios**:

1. **Complete Story Creation Workflow**:
   - User creates story
   - Verify story appears in getAllStoryIds
   - Verify story is retrievable
   - Verify first paragraph is in story

2. **Multi-User Contribution Workflow**:
   - User 1 creates story
   - User 2 adds paragraph
   - Users 3, 4, 5 vote for paragraph
   - Verify paragraph acceptance
   - Verify all reputation updates

3. **Pending Paragraph Management**:
   - Create story with multiple pending paragraphs
   - Query pending paragraphs
   - Vote to accept some
   - Verify pending list updates correctly

### Test Utilities and Fixtures

**Deployment Fixture**:
```javascript
async function deployStoryChainFixture() {
  const [owner, user1, user2, user3, user4] = await ethers.getSigners();
  const StoryChain = await ethers.getContractFactory("StoryChain");
  const storyChain = await StoryChain.deploy();
  await storyChain.waitForDeployment();
  return { storyChain, owner, user1, user2, user3, user4 };
}
```

**Story Creation Helper**:
```javascript
async function createStory(contract, signer, title = "Test Story", content = "Test content") {
  const tx = await contract.connect(signer).createStory(title, content);
  const receipt = await tx.wait();
  return { tx, receipt, storyId: 0 }; // Assuming first story
}
```

**Voting Helper**:
```javascript
async function castVotes(contract, paragraphId, voters) {
  const votes = [];
  for (const voter of voters) {
    const tx = await contract.connect(voter).voteForParagraph(paragraphId);
    votes.push(await tx.wait());
  }
  return votes;
}
```

**Event Verification Helper**:
```javascript
function expectEvent(receipt, eventName, expectedArgs) {
  const event = receipt.logs.find(log => log.eventName === eventName);
  expect(event).to.exist;
  for (const [key, value] of Object.entries(expectedArgs)) {
    expect(event.args[key]).to.equal(value);
  }
}
```

### Test Execution

**Running Tests**:
```bash
# Run all tests
npx hardhat test

# Run specific test file
npx hardhat test test/StoryChain.test.js

# Run property-based tests
npx hardhat test test/StoryChain.properties.test.js

# Run with gas reporting
REPORT_GAS=true npx hardhat test

# Run with coverage
npx hardhat coverage
```

**Test Organization**:
- Unit tests: Fast, isolated, test individual functions
- Property tests: Comprehensive, test universal properties with many inputs
- Integration tests: Slower, test complete workflows

**Test Execution Order**:
1. Unit tests (fastest feedback)
2. Property-based tests (comprehensive coverage)
3. Integration tests (end-to-end validation)

### Coverage Goals

**Smart Contract Coverage**:
- 100% function coverage
- 100% branch coverage for critical paths
- All error conditions tested
- All events verified

**Frontend Service Coverage**:
- All wrapper functions tested
- Success and error paths covered
- Parameter validation tested

**Integration Coverage**:
- All user workflows tested
- Multi-user interactions verified
- Edge cases and race conditions covered

## Implementation Notes

### Hardhat Configuration

**hardhat.config.js additions**:
```javascript
module.exports = {
  solidity: "0.8.20",
  networks: {
    hardhat: {
      chainId: 1337
    }
  },
  paths: {
    tests: "./test"
  }
};
```

### Dependencies

**Required npm packages**:
```json
{
  "devDependencies": {
    "@nomicfoundation/hardhat-chai-matchers": "^2.0.0",
    "@nomicfoundation/hardhat-ethers": "^3.0.0",
    "chai": "^4.3.10",
    "fast-check": "^3.15.0",
    "hardhat": "^2.19.0",
    "ethers": "^6.9.0"
  }
}
```

### Test File Structure

```
test/
├── StoryChain.test.js           # Unit tests
├── StoryChain.properties.test.js # Property-based tests
├── Integration.test.js           # Integration tests
└── helpers/
    ├── fixtures.js               # Deployment fixtures
    ├── generators.js             # fast-check generators
    └── assertions.js             # Custom assertions
```

### Continuous Integration

**GitHub Actions workflow** (`.github/workflows/test.yml`):
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npx hardhat test
      - run: npx hardhat coverage
```

## Success Criteria

The testing implementation is complete when:

1. All unit tests pass and cover critical functionality
2. All property-based tests pass with 100+ iterations each
3. All integration tests pass and verify end-to-end workflows
4. Smart contract has >95% code coverage
5. All edge cases and error conditions are tested
6. Test suite runs in under 2 minutes
7. Tests are well-documented and maintainable
8. CI/CD pipeline runs tests automatically on commits
