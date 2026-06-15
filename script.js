// Aayush Mehmi, 6/14/2026

let choices = ["Bear", "Ninja", "Hunter"];
let playerWins = 0;
let computerWins = 0;

function playGame(playerChoice) {
    let computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result = "";

    if (playerChoice === computerChoice) {
        result = "Tie!";
    } else if (
        (playerChoice === "Bear" && computerChoice === "Hunter") ||
        (playerChoice === "Hunter" && computerChoice === "Ninja") ||
        (playerChoice === "Ninja" && computerChoice === "Bear")
    ) {
        result = "You win!";
        playerWins++;
    } else {
        result = "The computer wins!";
        computerWins++;
    }

    document.getElementById("results").style.display = "block";
    document.getElementById("score").style.display = "block";
    document.getElementById("bottomLine").style.display = "block";
    document.getElementById("lastLine").style.display = "block";

    document.getElementById("results").innerHTML =
        "You chose " + playerChoice + ".<br><br>" +
        "The computer chose " + computerChoice + "<br><br>" +
        result;

    document.getElementById("score").innerHTML =
        "Your Wins: " + playerWins + "<br>" +
        "Computer Wins: " + computerWins;

    document.getElementById("againArea").innerHTML =
        '<button id="againButton">Play Again?</button>';

    document.getElementById("againButton").addEventListener("click", playAgain);
}

function playAgain() {
    document.getElementById("results").style.display = "none";
    document.getElementById("score").style.display = "none";
    document.getElementById("bottomLine").style.display = "none";
    document.getElementById("lastLine").style.display = "none";
    document.getElementById("againArea").innerHTML = "";
}

document.getElementById("bearButton").addEventListener("click", function() {
    playGame("Bear");
});

document.getElementById("ninjaButton").addEventListener("click", function() {
    playGame("Ninja");
});

document.getElementById("hunterButton").addEventListener("click", function() {
    playGame("Hunter");
});