// scripts/deploy.js
const hre = require("hardhat"); // Hardhat Runtime Environment

async function main() {
    // Get the contract factory for SimpleWallet
    // This is like getting the blueprint for your contract.
    const SimpleWallet = await hre.ethers.getContractFactory("SimpleWallet");

    // Deploy the contract to the network
    // This actually creates an instance of your contract on the blockchain.
    const simpleWallet = await SimpleWallet.deploy();

    // Wait for the deployment transaction to be confirmed on the network
    await simpleWallet.waitForDeployment();

    // Print the deployed address to the console.
    // THIS IS THE ADDRESS YOU NEED FOR YOUR frontend's app.js!
    console.log(`SimpleWallet deployed to: ${simpleWallet.target}`);
}

// Standard Hardhat pattern to properly handle errors during deployment.
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});