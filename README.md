# Simple On-Chain Cryptocurrency Wallet

![Web3 Wallet Screenshot Placeholder](https://via.placeholder.com/800x400?text=Simple+Web3+Wallet+Screenshot)
*(Replace this placeholder with a real screenshot of your running dApp!)*

A beginner-friendly project demonstrating a basic on-chain cryptocurrency wallet system built with Solidity, Hardhat, and Web3.js. This dApp allows users to simulate holding and transferring a custom "coin" entirely within a smart contract on a local blockchain.

---

## 🧠 Concept

This project serves as an introductory dive into Web3 development, focusing on the core interaction between a frontend application and a smart contract deployed on a blockchain. All "coin" balances and transfer logic are handled immutably and transparently by the smart contract.

## ✨ Features

* **On-Chain Balances:** User balances are stored and managed directly within the Solidity smart contract.
* **On-Chain Transfers:** "Coins" are transferred between users via smart contract interactions.
* **Simple Minting:** A basic `mint` function for testing purposes to provide initial "coins" to accounts.
* **MetaMask Integration:** Frontend connects seamlessly with MetaMask for wallet management and transaction signing.
* **Local Development Setup:** Uses Hardhat for a robust local development and testing environment.

## 🚀 Technologies Used

* **Solidity:** Smart contract programming language.
* **Hardhat:** Ethereum development environment for compiling, deploying, and testing contracts.
* **JavaScript:** For frontend logic and Hardhat scripts/tests.
* **Web3.js:** JavaScript library for interacting with Ethereum blockchains from the frontend.
* **Node.js & npm:** JavaScript runtime and package manager.
* **MetaMask:** Browser extension wallet for dApp interaction.
* **HTML & CSS:** For the dApp's user interface.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

* **Git:** For cloning the repository.
    * [Download Git](https://git-scm.com/downloads)
* **Node.js & npm (or Yarn):** Node.js is the JavaScript runtime, and npm (Node Package Manager) comes with it.
    * [Download Node.js (LTS version recommended)](https://nodejs.org/en/download/)
    * Verify installation: `node -v` and `npm -v`
* **MetaMask:** A browser extension wallet.
    * [Install MetaMask](https://metamask.io/download/)
    * **Set up a local network in MetaMask:**
        * Network Name: `Hardhat Localhost`
        * New RPC URL: `http://127.0.0.1:8545`
        * Chain ID: `31337`
        * Currency Symbol: `ETH`

## ⚙️ Getting Started

Follow these steps to set up and run the project locally.

### 1. Clone the Repository

```bash
git clone [https://github.com/YOUR_USERNAME/simple-crypto-wallet.git](https://github.com/YOUR_USERNAME/simple-crypto-wallet.git) # Replace YOUR_USERNAME
cd simple-crypto-wallet
