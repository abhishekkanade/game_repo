const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const xScoreEl = document.getElementById("xScore");
const oScoreEl = document.getElementById("oScore");
const drawScoreEl = document.getElementById("drawScore");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

let scores = { X: 0, O: 0, draw: 0 };

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Add events
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => handleClick(cell, index));

  // Hover preview
  cell.addEventListener("mouseenter", () => {
    if (board[index] === "" && gameActive) {
      cell.classList.add("preview");
      cell.setAttribute("data-preview", currentPlayer);
    }
  });

  cell.addEventListener("mouseleave", () => {
    cell.classList.remove("preview");
    cell.removeAttribute("data-preview");
  });
});

function handleClick(cell, index) {
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  if (checkWin(index)) {
    statusText.textContent = `Player ${currentPlayer} Wins 🎉`;
    highlightWin();
    scores[currentPlayer]++;
    updateScore();
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "Draw 😐";
    scores.draw++;
    updateScore();
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

let winningPattern = null;

function checkWin() {
  return winPatterns.some(pattern => {
    if (pattern.every(i => board[i] === currentPlayer)) {
      winningPattern = pattern;
      return true;
    }
    return false;
  });
}

function highlightWin() {
  winningPattern.forEach(i => {
    cells[i].classList.add("win");
  });
}

function updateScore() {
  xScoreEl.textContent = scores.X;
  oScoreEl.textContent = scores.O;
  drawScoreEl.textContent = scores.draw;
}

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";
  statusText.textContent = "Player X's turn";
  winningPattern = null;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
}

function resetScore() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScore();
}