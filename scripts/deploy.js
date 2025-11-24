const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("Deploying StoryChain contract to local Ganache...");

  const StoryChain = await hre.ethers.getContractFactory("StoryChain");
  const storyChain = await StoryChain.deploy();

  await storyChain.waitForDeployment();

  const address = await storyChain.getAddress();
  console.log(`StoryChain deployed to: ${address}`);

  // Save contract address and ABI to frontend
  const contractData = {
    address: address,
    abi: JSON.parse(storyChain.interface.formatJson())
  };

  const frontendDir = path.join(__dirname, "../frontend/src");
  if (!fs.existsSync(frontendDir)) {
    fs.mkdirSync(frontendDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(frontendDir, "contract.json"),
    JSON.stringify(contractData, null, 2)
  );

  console.log("Contract ABI and address saved to frontend/src/contract.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
