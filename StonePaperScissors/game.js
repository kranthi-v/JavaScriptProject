let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePoints = document.querySelector("#user-score");
const comScorePoints = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"]
    const randIndex = Math.floor(Math.random() * 3);
    return options[randIndex];
}

const drawGame = () => {
    msg.textContent = "Game was drawn😊, Try again!"
    msg.style.backgroundColor = "purple"
}
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++
        userScorePoints.textContent = userScore;
        msg.textContent = `You Win!🎉 ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        computerScore++
        comScorePoints.textContent = computerScore;
        msg.textContent = `You Lost😌${compChoice} beats ${userChoice}, Try agian!`
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        //draw game
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            //scissors, paper
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //rock, scissors
            userWin = compChoice === "scissor" ? false : true;
        } else {
            //rock, paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
});