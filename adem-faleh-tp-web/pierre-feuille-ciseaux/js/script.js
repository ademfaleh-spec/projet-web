const WINNING_SCORE = 5;
const CHOICES = ["pierre", "feuille", "ciseaux"];
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const roundResultEl = document.getElementById("round-result");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");
const historyList = document.getElementById("history-list");

let playerScore = 0, computerScore = 0, roundNumber = 0;

function getComputerChoice() { return CHOICES[Math.floor(Math.random() * CHOICES.length)]; }
function determineWinner(p, c) {
  if (p === c) return "draw";
  if ((p === "pierre" && c === "ciseaux") || (p === "feuille" && c === "pierre") || (p === "ciseaux" && c === "feuille")) return "win";
  return "lose";
}
function addHistory(msg) { const li = document.createElement("li"); li.textContent = msg; historyList.prepend(li); }
function setButtonsDisabled(d) { choiceButtons.forEach((b) => { b.disabled = d; }); }
function playRound(playerChoice) {
  if (playerScore >= WINNING_SCORE || computerScore >= WINNING_SCORE) return;
  const computerChoice = getComputerChoice();
  const outcome = determineWinner(playerChoice, computerChoice);
  roundNumber += 1;
  roundResultEl.classList.remove("win", "lose", "draw");
  let summary = "";
  if (outcome === "win") { playerScore += 1; roundResultEl.classList.add("win"); summary = `Manche ${roundNumber} : Gagné ! (${playerChoice} bat ${computerChoice})`; }
  else if (outcome === "lose") { computerScore += 1; roundResultEl.classList.add("lose"); summary = `Manche ${roundNumber} : Perdu ! (${computerChoice} bat ${playerChoice})`; }
  else { roundResultEl.classList.add("draw"); summary = `Manche ${roundNumber} : Égalité (${playerChoice} vs ${computerChoice})`; }
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  roundResultEl.textContent = summary;
  addHistory(summary);
  if (playerScore === WINNING_SCORE) { roundResultEl.textContent = "Bravo ! Vous avez gagné la partie (5 points) !"; setButtonsDisabled(true); }
  else if (computerScore === WINNING_SCORE) { roundResultEl.textContent = "Dommage ! L'ordinateur a gagné la partie (5 points)."; setButtonsDisabled(true); }
}
function resetGame() {
  playerScore = 0; computerScore = 0; roundNumber = 0;
  playerScoreEl.textContent = "0"; computerScoreEl.textContent = "0";
  roundResultEl.classList.remove("win", "lose", "draw");
  roundResultEl.textContent = "Choisissez votre coup pour commencer !";
  historyList.innerHTML = "";
  setButtonsDisabled(false);
}
choiceButtons.forEach((b) => b.addEventListener("click", () => playRound(b.dataset.choice)));
resetBtn.addEventListener("click", resetGame);
