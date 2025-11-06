function getRandomIntInclusive(min,max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random()* (maxFloored - minCeiled + 1)+ minCeiled)
}


function getComputerChoice() {
    let a = getRandomIntInclusive(0,2)
    if (a === 0) {
        return "rock"
    }
    else if  (a === 1) {
        return "paper"
    }
    else  {
        return "scissors"
    }
}




function getHumanChoice() {
    return prompt("你要出什么呢？")
}




function playGame() {
    let humanScore = 0
    let computerScore = 0
    
    function playRound(humanChoice,computerChoice) {
        humanChoice = getHumanChoice()
        computerChoice = getComputerChoice()
        if (humanChoice.toLowerCase() === computerChoice.toLowerCase()) {
            console.log("平局")
        }
        else if ((humanChoice.toLowerCase() === "rock" && computerChoice === "scissors") || (humanChoice.toLowerCase() === "scissors" && computerChoice === "paper")
        || (humanChoice.toLowerCase() === "paper" && computerChoice === "rock")) {
            console.log("human win")
            humanScore ++
        }
        else  {
            console.log("computer win")
            computerScore ++
        }
    }

    for (let i = 0 ; i < 5 ; i ++) {
        playRound()
        console.log(humanScore, computerScore)
    }

}

playGame()
