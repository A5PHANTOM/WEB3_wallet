// test/SimpleWallet.test.js
const { expect } = require("chai"); // We use Chai for making assertions (e.g., expect a value to be something)
const { ethers } = require("hardhat"); // Hardhat's built-in Ethers.js library for interacting with contracts

// 'describe' groups related tests together. It takes a name and a function.
describe("SimpleWallet", function () {
    let SimpleWallet; // Variable to hold the deployed contract factory
    let simpleWallet; // Variable to hold the deployed contract instance
    let owner;        // Represents the deployer of the contract (default account 0 from Hardhat)
    let addr1;        // Another account for testing (default account 1)
    let addr2;        // Another account for testing (default account 2)
    let addrs;        // Array of all other accounts

    // 'beforeEach' is a Mocha hook that runs before each test case in this 'describe' block.
    // It's perfect for setting up a fresh state for every test.
    beforeEach(async function () {
        // Get the ContractFactory. 'SimpleWallet' matches the contract name in SimpleWallet.sol
        SimpleWallet = await ethers.getContractFactory("SimpleWallet");
        // Get a list of test accounts provided by Hardhat (10 accounts by default).
        [owner, addr1, addr2, ...addrs] = await ethers.getSigners();

        // Deploy a new instance of the SimpleWallet contract before each test.
        // This ensures each test starts with a clean slate.
        simpleWallet = await SimpleWallet.deploy();
        // Wait for the contract to be deployed.
        await simpleWallet.waitForDeployment();
        // Get the deployed address.
        //console.log("SimpleWallet deployed to:", simpleWallet.target); // Uncomment to see the deployed address during tests
    });

    // Test Case 1: Check that a new account’s balance is 0
    it("Should have 0 balance for a new account", async function () {
        // Check addr1's balance using the balanceOf function on the contract
        const addr1Balance = await simpleWallet.balanceOf(addr1.address);
        // Use Chai's 'expect' to assert that the balance is 0
        expect(addr1Balance).to.equal(0);
    });

    // Test Case 2: Minting and checking balance
    it("Should allow minting tokens and update balances", async function () {
        const mintAmount = 1000;

        // Call the 'mint' function. Since 'mint' modifies the blockchain, it's a transaction.
        // Transactions require gas and are signed by an account. By default, 'owner' signs.
        await simpleWallet.mint(addr1.address, mintAmount);

        // Check addr1's balance after minting
        const addr1Balance = await simpleWallet.balanceOf(addr1.address);
        expect(addr1Balance).to.equal(mintAmount);

        // Mint to another address
        await simpleWallet.mint(addr2.address, 500);
        const addr2Balance = await simpleWallet.balanceOf(addr2.address);
        expect(addr2Balance).to.equal(500);
    });

    // Test Case 3: Transferring tokens and checking balances
    it("Should allow transfer of tokens between accounts", async function () {
        const initialMint = 2000;
        const transferAmount = 500;

        // First, mint some tokens to addr1
        await simpleWallet.mint(addr1.address, initialMint);
        expect(await simpleWallet.balanceOf(addr1.address)).to.equal(initialMint);

        // Connect to addr1's wallet to send the transfer transaction
        // When calling functions that modify state, you need to specify which account is calling it.
        // 'connect(addr1)' creates a new contract instance connected to addr1's signer.
        await simpleWallet.connect(addr1).transfer(addr2.address, transferAmount);

        // Check balances after transfer
        expect(await simpleWallet.balanceOf(addr1.address)).to.equal(initialMint - transferAmount);
        expect(await simpleWallet.balanceOf(addr2.address)).to.equal(transferAmount);
    });

    // Test Case 4: Transferring more than available balance (should fail)
    it("Should fail if sender tries to transfer more than their balance", async function () {
        const initialMint = 100;
        const transferAmount = 200; // More than initialMint

        await simpleWallet.mint(addr1.address, initialMint);

        // Use 'expect(...).to.be.revertedWith(...)' to check for failed transactions.
        // This is how you test if a 'require' statement in your contract correctly prevented a transaction.
        await expect(simpleWallet.connect(addr1).transfer(addr2.address, transferAmount))
            .to.be.revertedWith("Insufficient balance for transfer");

        // Ensure balances haven't changed after the failed transaction
        expect(await simpleWallet.balanceOf(addr1.address)).to.equal(initialMint);
        expect(await simpleWallet.balanceOf(addr2.address)).to.equal(0);
    });

    // Test Case 5: Verify Transfer event emission
    it("Should emit a Transfer event on successful transfer", async function () {
        const initialMint = 1000;
        const transferAmount = 300;

        await simpleWallet.mint(addr1.address, initialMint);

        // Use 'expect(...).to.emit(...)' to check if a specific event was emitted.
        await expect(simpleWallet.connect(addr1).transfer(addr2.address, transferAmount))
            .to.emit(simpleWallet, "Transfer") // Check if 'Transfer' event was emitted by 'simpleWallet' contract
            .withArgs(addr1.address, addr2.address, transferAmount); // Check if the event was emitted with the correct arguments
    });

    // Test Case 6: Cannot transfer to zero address
it("Should not allow transfer to zero address", async function () {
    await simpleWallet.mint(owner.address, 100); // Mint some to owner

    // This is the line that's causing the error:
    await expect(simpleWallet.transfer('0x0000000000000000000000000000000000000000', 10))
    .to.be.revertedWith("Cannot transfer to zero address");
});
    // Test Case 7: Cannot transfer zero amount
    it("Should not allow transfer of zero amount", async function () {
        await simpleWallet.mint(owner.address, 100);

        await expect(simpleWallet.transfer(addr1.address, 0))
            .to.be.revertedWith("Transfer amount must be greater than zero");
    });
});