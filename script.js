function getComputerChoice() {
    let comp= Math.random()

    if (comp < 1/3) {
      return "rock"
    }
        else if (comp < 2/3){
      return "scissors"
        }
    else  {
       return "paper"
    }
}
    
function getHumanChoice() {
    let human = prompt("choose rock, paper, scissors:")
        return human
}
            
function playGame(){

    let humanScore = 0
    let computerScore = 0

function playRound(humanChoice, computerChoice) {
    humanChoice = (humanChoice .toLowerCase())

    if (humanChoice === computerChoice) {
        console.log("You tie")}

    else if ((humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")) {
        console.log ("You win")
          humanScore++}

        else {
            console.log("You lost")
              computerScore++
        } 
}
   playRound(getHumanChoice(), getComputerChoice())
   playRound(getHumanChoice(), getComputerChoice())
   playRound(getHumanChoice(), getComputerChoice())
   playRound(getHumanChoice(), getComputerChoice())
   playRound(getHumanChoice(), getComputerChoice())

   if (humanScore > computerScore) {
       console.log("Final Result : You win!")
   }

    else if (computerScore > humanScore) {
        console.log("Final Result : You lost!")
    }

    else {
        console.log("Final Result : You tie!")
    }
}

    playGame()