const { expect } = require("chai");

/**
 * Helper to verify event emission with expected arguments
 * @param {Object} receipt - Transaction receipt
 * @param {Contract} contract - Contract instance for parsing logs
 * @param {string} eventName - Name of the event to check
 * @param {Object} expectedArgs - Object with expected argument values
 */
function expectEvent(receipt, contract, eventName, expectedArgs = {}) {
  const event = receipt.logs.find(log => {
    try {
      const parsed = contract.interface.parseLog(log);
      return parsed && parsed.name === eventName;
    } catch {
      return false;
    }
  });
  
  expect(event, `Event ${eventName} not found in transaction logs`).to.exist;
  
  const parsedEvent = contract.interface.parseLog(event);
  
  for (const [key, value] of Object.entries(expectedArgs)) {
    expect(parsedEvent.args[key], `Event argument ${key} mismatch`).to.equal(value);
  }
  
  return parsedEvent;
}

/**
 * Helper to expect a transaction to be reverted with a specific reason
 * @param {Promise} txPromise - Transaction promise
 * @param {string} reason - Expected revert reason
 */
async function expectRevert(txPromise, reason) {
  await expect(txPromise).to.be.revertedWith(reason);
}

/**
 * Helper to check if a value is monotonically increasing
 * @param {Array<number>} values - Array of values to check
 * @returns {boolean} True if values are monotonically increasing
 */
function isMonotonicallyIncreasing(values) {
  for (let i = 1; i < values.length; i++) {
    if (values[i] < values[i - 1]) {
      return false;
    }
  }
  return true;
}

module.exports = {
  expectEvent,
  expectRevert,
  isMonotonicallyIncreasing
};
