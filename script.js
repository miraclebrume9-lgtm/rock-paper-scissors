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
    