console.log("Hello Javascript");

let humanScore = 0;
let computerScore = 0;

function getHumanChoice() {
    let input = prompt("Enter your move");
    if(!input) return "";
    return input.toLowerCase();
}

function getComputerChoice() {
    const randomNum = Math.random();

    if (randomNum < 0.33 ) {
        return "rock";
    }
    else if (randomNum > 0.33 && randomNum < 0.66){
      return  "paper";
    }
    else {
        return "scissor";
    }
}

function playRound(humanChoice, computerChoice) {
 
    if (humanChoice === computerChoice) {
    return "Draw"
    }
    else if (humanChoice === "rock" && computerChoice ==="scissor") {
    humanScore++;
    return "You Win Rock beats Sciccor.";
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
    computerScore++;
    return "You Lose! paper beats rock";
    }

    else if (humanChoice === "paper" && computerChoice === "rock") {
      humanScore++;
    return "You Win! Paper beats Rock";
    }

    else if (humanChoice === "paper" && computerChoice === "scissor") {
    computerScore++;
    return "You Lose! Scissor beats Paper";
    }
    else if (humanChoice ==="scissor" && computerChoice === "rock") {
    computerScore++;
    return "You Lose ! Rock beats Scissors";
    }
    else if (humanChoice === "scissor" && computerChoice === "paper") {
      humanScore++;
    return "You Win! Scissor beats Paper";
    }
    else {
    return "Please provide the correct input bro";
    } 
}

function playGame(rounds) {
    for (let i = 0; i < rounds; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        console.log(playRound(humanChoice,computerChoice));
         console.log(`Human score is  ${humanScore} and computer score is ${computerScore} `);
    }
}

playGame(5);
console.log(`final score \n
    human = ${humanScore} \n
    computer = ${computerScore}
    `)

