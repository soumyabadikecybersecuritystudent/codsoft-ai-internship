const board = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let gameBoard = ["", "", "", "", "", "", "", "", ""];
let human = "X";
let ai = "O";
let gameOver = false;

board.forEach(cell => {
    cell.addEventListener("click", playerMove);
});

function playerMove(e) {
    const index = e.target.dataset.index;

    if (gameBoard[index] !== "" || gameOver) return;

    gameBoard[index] = human;
    e.target.textContent = human;

    if (checkWinner(gameBoard, human)) {
        statusText.textContent = "You Win!";
        gameOver = true;
        return;
    }

    if (isDraw()) {
        statusText.textContent = "Draw!";
        gameOver = true;
        return;
    }

    aiMove();
}

function aiMove() {
    let bestScore = -Infinity;
    let move;

    for (let i = 0; i < gameBoard.length; i++) {
        if (gameBoard[i] === "") {
            gameBoard[i] = ai;

            let score = minimax(gameBoard, 0, false);

            gameBoard[i] = "";

            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    gameBoard[move] = ai;
    board[move].textContent = ai;

    if (checkWinner(gameBoard, ai)) {
        statusText.textContent = "AI Wins!";
        gameOver = true;
        return;
    }

    if (isDraw()) {
        statusText.textContent = "Draw!";
        gameOver = true;
    }
}

function minimax(boardState, depth, isMaximizing) {

    if (checkWinner(boardState, ai)) return 10 - depth;
    if (checkWinner(boardState, human)) return depth - 10;
    if (!boardState.includes("")) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;

        for (let i = 0; i < boardState.length; i++) {
            if (boardState[i] === "") {
                boardState[i] = ai;
                let score = minimax(boardState, depth + 1, false);
                boardState[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }

        return bestScore;
    } else {
        let bestScore = Infinity;

        for (let i = 0; i < boardState.length; i++) {
            if (boardState[i] === "") {
                boardState[i] = human;
                let score = minimax(boardState, depth + 1, true);
                boardState[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }

        return bestScore;
    }
}

function checkWinner(boardState, player) {
    const winPatterns = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    return winPatterns.some(pattern =>
        pattern.every(index => boardState[index] === player)
    );
}

function isDraw() {
    return !gameBoard.includes("");
}

function restartGame() {
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    gameOver = false;
    statusText.textContent = "Your Turn (X)";

    board.forEach(cell => {
        cell.textContent = "";
    });
}