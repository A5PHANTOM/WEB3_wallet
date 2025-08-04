// app.js

// Global variables to hold key objects for interacting with the blockchain.
// 'web3' will be our main connection to the Ethereum network (via MetaMask).
let web3;
// 'simpleWalletContract' will be our JavaScript representation of the deployed smart contract.
let simpleWalletContract;
// 'currentAccount' will store the Ethereum address of the user connected via MetaMask.
let currentAccount = null;

// --- Configuration (IMPORTANT: You will update these later!) ---

// This is the address where your smart contract will live on the blockchain.
// For now, it's a placeholder. You will replace "YOUR_CONTRACT_ADDRESS_HERE"
// with the actual address after you deploy your contract in Section 5.3.
const CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; // <<< REPLACE THIS LATER!

// This is the ABI (Application Binary Interface) of your smart contract.
// It's like an instruction manual that tells JavaScript how to talk to your contract:
// what functions it has, what arguments they take, what they return, etc.
// You copy this from 'artifacts/contracts/SimpleWallet.sol/SimpleWallet.json'
const CONTRACT_ABI = 
[
     {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "to",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "Minted",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "from",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "to",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "Transfer",
      "type": "event"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_owner",
          "type": "address"
        }
      ],
      "name": "balanceOf",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_to",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "_amount",
          "type": "uint256"
        }
      ],
      "name": "mint",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_recipient",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "_amount",
          "type": "uint256"
        }
      ],
      "name": "transfer",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
];
    // PASTE YOUR FULL CONTRACT ABI ARRAY HERE
    // It will be a very long JSON array, like the example structure below.
    // Make sure it's inside the square brackets `[]`.
   



// --- Utility Functions ---

// A simple helper function to update the status message displayed on the web page.
function setStatus(message) {
    document.getElementById('status').innerText = message;
}

// --- Core Web3 Functions ---

// Function to connect the user's MetaMask wallet to our dApp.
// It's asynchronous because it interacts with MetaMask and the blockchain (which takes time).
async function connectWallet() {
    // Check if MetaMask (or another Web3 provider) is installed in the browser.
    // MetaMask injects a 'window.ethereum' object into the browser.
    if (typeof window.ethereum !== 'undefined') {
        try {
            // Request account access from MetaMask.
            // This will prompt the user to connect their wallet.
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            // Get the first account connected by the user.
            currentAccount = accounts[0];
            // Update the HTML element with the connected account address.
            document.getElementById('accountAddress').innerText = currentAccount;
            // Update the status message for the user.
            setStatus(`Connected to MetaMask. Account: ${currentAccount.substring(0, 6)}...${currentAccount.substring(currentAccount.length - 4)}`);

            // Initialize Web3.js with the MetaMask provider.
            // This tells Web3.js to use MetaMask's connection to the blockchain.
            web3 = new Web3(window.ethereum);

            // Create a JavaScript object representing our deployed smart contract.
            // We pass its ABI (how to talk to it) and its address (where it lives).
            simpleWalletContract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);

            // Add event listeners to detect when the user changes accounts or network in MetaMask.
            // This helps keep our dApp's state in sync with MetaMask.
            window.ethereum.on('accountsChanged', handleAccountsChanged);
            window.ethereum.on('chainChanged', handleChainChanged);

            // Immediately update balances after a successful connection.
            updateBalances();

        } catch (error) {
            // Handle cases where the user denies connection or other errors occur.
            console.error("User denied account access or other error:", error);
            setStatus("Failed to connect to MetaMask. " + (error.message || error.code));
        }
    } else {
        // If MetaMask is not detected, inform the user.
        setStatus("MetaMask not detected! Please install MetaMask.");
        alert("MetaMask is not installed. Please install it to use this dApp.");
    }
}

// Function to handle when the user changes their connected account in MetaMask.
function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        // User has disconnected all accounts.
        console.log("Please connect to MetaMask.");
        setStatus("Please connect to MetaMask.");
        document.getElementById('accountAddress').innerText = "Not Connected";
        document.getElementById('contractBalance').innerText = "0";
        currentAccount = null;
    } else if (accounts[0] !== currentAccount) {
        // User has switched to a different account.
        currentAccount = accounts[0];
        document.getElementById('accountAddress').innerText = currentAccount;
        setStatus(`Account changed to: ${currentAccount.substring(0, 6)}...${currentAccount.substring(currentAccount.length - 4)}`);
        updateBalances(); // Update balances for the new account.
    }
}

// Function to handle when the user changes the blockchain network in MetaMask.
function handleChainChanged(chainId) {
    // It's generally best practice to reload the page when the chain changes
    // to ensure all Web3.js connections and contract instances are refreshed for the new network.
    console.log(`Chain changed to ${chainId}. Reloading page...`);
    window.location.reload();
}


// Function to fetch and display the user's token balance from the smart contract.
async function updateBalances() {
    if (!simpleWalletContract || !currentAccount) {
        return;
    }

    try {
        // THESE ARE THE LINES I NEED THE OUTPUT FROM:
        console.log("Attempting to call balanceOf. simpleWalletContract:", simpleWalletContract);
        console.log("Methods property:", simpleWalletContract.methods);
        console.log("balanceOf method existence:", simpleWalletContract.methods.balanceOf);

        const balance = await simpleWalletContract.methods.balanceOf(currentAccount).call();
        document.getElementById('contractBalance').innerText = balance.toString();

    } catch (error) {
        console.error("Error updating balances:", error);
        setStatus("Error updating balances. Check console for details.");
    }
}


// Function to allow the user to "mint" new coins into their wallet (for testing purposes).
async function mintTokens() {
    if (!simpleWalletContract || !currentAccount) {
        alert("Please connect your wallet first.");
        return;
    }

    // Get the amount to mint from the input field.
    const amountToMint = document.getElementById('mintAmount').value;
    // Basic validation for the input amount.
    if (!amountToMint || isNaN(amountToMint) || parseFloat(amountToMint) <= 0) {
        alert("Please enter a valid amount to mint (greater than 0).");
        return;
    }

    setStatus(`Minting ${amountToMint} coins... Please confirm in MetaMask.`);
    try {
        // Call the 'mint' function on the smart contract.
        // '.send()' is used for functions that *change data* on the blockchain.
        // These require a transaction, cost gas, and need user confirmation in MetaMask.
        // 'from: currentAccount' specifies which wallet is initiating the transaction.
        const tx = await simpleWalletContract.methods.mint(currentAccount, amountToMint).send({ from: currentAccount });
        console.log("Mint Transaction:", tx); // Log the transaction details for debugging.
        setStatus(`Mint successful! Transaction hash: ${tx.transactionHash.substring(0, 10)}...`); // Display success message.
        document.getElementById('mintAmount').value = ""; // Clear the input field.
        updateBalances(); // Refresh the displayed balance after the transaction is confirmed.
    } catch (error) {
        console.error("Mint failed:", error); // Log any errors during the transaction.
        setStatus(`Mint failed: ${error.message || error.code}`); // Display error message to user.
    }
}

// Function to allow the user to transfer coins to another address.
async function transferCoins() {
    if (!simpleWalletContract || !currentAccount) {
        alert("Please connect your wallet first.");
        return;
    }

    // Get recipient address and amount from input fields.
    const recipientAddress = document.getElementById('transferToAddress').value;
    const amountToTransfer = document.getElementById('transferAmount').value;

    // Validate the recipient address is a valid Ethereum address.
    if (!web3.utils.isAddress(recipientAddress)) {
        alert("Please enter a valid recipient Ethereum address.");
        return;
    }
    // Basic validation for the transfer amount.
    if (!amountToTransfer || isNaN(amountToTransfer) || parseFloat(amountToTransfer) <= 0) {
        alert("Please enter a valid amount to transfer (greater than 0).");
        return;
    }

    setStatus(`Transferring ${amountToTransfer} coins to ${recipientAddress.substring(0, 6)}... Please confirm in MetaMask.`);
    try {
        // Call the 'transfer' function on the smart contract, similar to 'mint'.
        const tx = await simpleWalletContract.methods.transfer(recipientAddress, amountToTransfer).send({ from: currentAccount });
        console.log("Transfer Transaction:", tx);
        setStatus(`Transfer successful! Transaction hash: ${tx.transactionHash.substring(0, 10)}...`);
        document.getElementById('transferToAddress').value = ""; // Clear input fields.
        document.getElementById('transferAmount').value = "";
        updateBalances(); // Refresh balance after transfer.
    } catch (error) {
        console.error("Transfer failed:", error);
        setStatus(`Transfer failed: ${error.message || error.code}`);
    }
}

// --- Initial Load ---
// This code runs when the web page first loads.
window.addEventListener('load', () => {
    // If MetaMask is available and already has a selected account, try to connect automatically.
    if (window.ethereum && window.ethereum.selectedAddress) {
        connectWallet();
    } else {
        // Otherwise, prompt the user to connect.
        setStatus("Please connect to MetaMask.");
    }
});

// Make functions globally accessible so they can be called from HTML's onclick attributes.
window.connectWallet = connectWallet;
window.updateBalances = updateBalances;
window.mintTokens = mintTokens;
window.transferCoins = transferCoins;