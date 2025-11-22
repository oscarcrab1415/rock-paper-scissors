// Rock Paper Scissors Game
console.log("Hello World! JavaScript is connected.");

// Step 4: Initialize score variables
// These are "global" variables - accessible from anywhere in our code
let humanScore = 0;
let computerScore = 0;

// Step 2: Computer's choice function
function getComputerChoice() {
    // Generate a random number between 0 and 2
    // Math.random() gives us a decimal between 0 and 0.999...
    // Multiply by 3 gives us 0 to 2.999...
    // Math.floor() rounds down to 0, 1, or 2
    const randomNumber = Math.floor(Math.random() * 3);

    // Use if/else to convert the number to a choice
    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

// Test the function - uncomment the line below to test
// console.log(getComputerChoice());

// Step 3: Human's choice function
function getHumanChoice() {
    // prompt() shows a popup and stores the user's input
    const choice = prompt("Enter your choice: rock, paper, or scissors");

    // Return the choice (we'll make it case-insensitive later)
    return choice;
}

// Test the function - uncomment the line below to test
// console.log(getHumanChoice());

// Step 5: Play a single round
function playRound(humanChoice, computerChoice) {
    // Make humanChoice case-insensitive
    // "ROCK" or "Rock" becomes "rock"
    humanChoice = humanChoice.toLowerCase();

    // Check for a tie
    if (humanChoice === computerChoice) {
        console.log(`It's a tie! Both chose ${humanChoice}`);
        return;  // Exit the function early
    }

    // Check all winning conditions for the human
    // Rock beats scissors
    // Paper beats rock
    // Scissors beats paper
    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;  // Add 1 to human's score
    } else {
        // If it's not a tie and human didn't win, computer wins
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;  // Add 1 to computer's score
    }
}

// Test the function - uncomment the lines below to test
// playRound("rock", "scissors");  // Should say "You win!"
// playRound("paper", "scissors"); // Should say "You lose!"

// Step 6: Play the full game (5 rounds)
function playGame() {
    // Reset scores at the start of a new game
    humanScore = 0;
    computerScore = 0;

    console.log("=== Welcome to Rock Paper Scissors! ===");
    console.log("You'll play 5 rounds against the computer.\n");

    // Loop 5 times
    for (let i = 1; i <= 5; i++) {
        console.log(`--- Round ${i} ---`);

        // Get choices from both players
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        // Play the round
        playRound(humanSelection, computerSelection);

        // Show current score
        console.log(`Score: You ${humanScore} - ${computerScore} Computer\n`);
    }

    // Announce the final winner
    console.log("=== GAME OVER ===");
    console.log(`Final Score: You ${humanScore} - ${computerScore} Computer`);

    if (humanScore > computerScore) {
        console.log("🎉 Congratulations! You won the game!");
    } else if (computerScore > humanScore) {
        console.log("😢 You lost the game. Better luck next time!");
    } else {
        console.log("🤝 It's a tie game!");
    }
}

// To start the game, type: playGame()
console.log("\n✨ Game ready! Type 'playGame()' in the console to start! ✨");
