let voteA = document.querySelector(".vote-a");
let voteB = document.querySelector(".vote-b");

let btnA = document.querySelector(".btn-a");
let btnB = document.querySelector(".btn-b");
let winner = document.querySelector(".winner");
let resetBtn = document.querySelector(".reset-btn");
let countA = 0;
let countB = 0;

function updateWinner() {
    if (countA > countB) {
        winner.textContent = "Candidate A is Winning";
    } else if (countB > countA) {
        winner.textContent = "Candidate B is Winning";
    } else if (countA === 0 && countB === 0) {
        winner.textContent = "No Winner Yet";
    } else {
        winner.textContent = "It's a Tie";
    }
}
btnA.addEventListener("click", function () {
    even
    countA++;
    voteA.textContent = countA;
    updateWinner();
});
btnB.addEventListener("click", function () {
    countB++;
    voteB.textContent = countB;
    updateWinner();
});
resetBtn.addEventListener("click", function () {
    countA = 0;
    countB = 0;

    voteA.textContent = countA;
    voteB.textContent = countB;
    winner.textContent = "No Winner Yet";
});
