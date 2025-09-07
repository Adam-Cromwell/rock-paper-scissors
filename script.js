//Code than random give me a rock, paper, scissors

function getComputerChoice() {
  const randomNumber = Math.random();

  let computerMove = ""; //outside the scope

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = "rock"; //console.log('rock'); this one was the first try
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    // const computerMove. the const was eliminate for the 'let computerMove'
    computerMove = "paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = "scissors";
  }

  return computerMove;
}

//this part will give me a result between computer and human

function getResult(humanMove, computerMove) {
  if (humanMove === computerMove) {
    return "Tie";
  } else if (
    (humanMove === "rock" && computerMove === "scissors") ||
    (humanMove === "paper" && computerMove === "rock") ||
    (humanMove === "scissors" && computerMove === "paper")
  ) {
    return "you win";
  } else {
    return "you lose";
  }
}

//show in the screen

function playGame(humanMove) {
  const computerMove = getComputerChoice();
  const result = getResult(humanMove, computerMove);

  alert(`Computer picked: ${computerMove}\nResult: ${result}`);
}
