// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0; // Specifies the Solidity compiler version

// This contract will simulate a basic cryptocurrency wallet.
contract SimpleWallet {
    // A mapping to store the balance of each user address.
    // 'address' is the key (user's unique blockchain address).
    // 'uint256' is the value (their balance, an unsigned integer of 256 bits, meaning non-negative).
    mapping(address => uint256) private balances; // 'private' means it can only be accessed within the contract itself,
                                                // but we'll add a public function to read balances.

    // --- Events ---
    // Events are a way for your smart contract to "log" information to the blockchain.
    // Frontend applications can listen for these events to update their UI or react to changes.
    // 'indexed' means you can efficiently search for events based on these parameters.

    event Minted(address indexed to, uint256 amount);
    event Transfer(address indexed from, address indexed to, uint256 amount);

    // --- Functions ---

    // 1. mint(address _to, uint256 _amount)
    // This function is for testing purposes only to give users some initial "coins".
    // In a real application, this would be more restricted (e.g., only callable by the contract owner).
    function mint(address _to, uint256 _amount) public {
        // 'require' statements are crucial for validating inputs and preventing unexpected behavior.
        // If the condition is false, the transaction is reverted, and all changes are undone.
        require(_to != address(0), "Cannot mint to zero address"); // Ensure _to is a valid address
        require(_amount > 0, "Mint amount must be greater than zero"); // Ensure amount is positive

        balances[_to] += _amount; // Add the minted amount to the recipient's balance
        emit Minted(_to, _amount); // Emit an event to log the minting activity
    }

    // 2. transfer(address _recipient, uint256 _amount)
    // Allows a user to transfer their "coins" from their balance in this contract to another user.
    function transfer(address _recipient, uint256 _amount) public {
        require(_recipient != address(0), "Cannot transfer to zero address"); // Ensure recipient is valid
        require(_amount > 0, "Transfer amount must be greater than zero"); // Ensure amount is positive
        // msg.sender is a global variable in Solidity that refers to the address
        // that called the current function (i.e., the person sending the transaction).
        require(balances[msg.sender] >= _amount, "Insufficient balance for transfer"); // Check sender's balance

        // Deduct from sender's balance and add to recipient's balance
        balances[msg.sender] -= _amount;
        balances[_recipient] += _amount;

        // Emit a Transfer event to log this transaction on the blockchain
        emit Transfer(msg.sender, _recipient, _amount);
    }

    // 3. balanceOf(address _owner)
    // A 'view' function means it only reads data from the blockchain and does not modify its state.
    // Therefore, calling a 'view' function is free (no gas cost).
    function balanceOf(address _owner) public view returns (uint256) {
        return balances[_owner]; // Return the balance of the requested address
    }
}