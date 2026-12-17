// ---------- Player: factory function (we need two of them) ----------
function createPlayer(name, marker) {
  return { name, marker };
}

// ---------- Gameboard: module pattern (we need only one) ----------
const Gameboard = (function () {
  let board = Array(9).fill("");

  const getBoard = () => [...board]; // a copy, so outside code can't change it directly

  const placeMark = (index, marker) => {
    if (board[index] !== "") return false; // spot already taken
    board[index] = marker;
    return true;
  };

  const reset = () => {
    board = Array(9).fill("");
  };

  return { getBoard, placeMark, reset };
})();

// ---------- GameController: controls the flow of the game ----------
const GameController = (function () {
  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6],            // diagonals
  ];

  let players = [];
  let currentPlayer = null;
  let winningLine = null;
  let gameOver = false;

  const start = (nameX, nameO) => {
    players = [
      createPlayer(nameX || "Player 1", "X"),
      createPlayer(nameO || "Player 2", "O"),
    ];
    currentPlayer = players[0];
    winningLine = null;
    gameOver = false;
    Gameboard.reset();
  };

  const checkWinner = () => {
    const board = Gameboard.getBoard();
    const line = winningLines.find(
      ([a, b, c]) => board[a] !== "" && board[a] === board[b] && board[a] === board[c]
    );
    return line || null;
  };

  const isTie = () => Gameboard.getBoard().every((cell) => cell !== "");

  const playRound = (index) => {
    if (gameOver || !currentPlayer) return;

    const placed = Gameboard.placeMark(index, currentPlayer.marker);
    if (!placed) return;

    const line = checkWinner();
    if (line) {
      winningLine = line;
      gameOver = true;
      return; // currentPlayer stays as the winner
    }

    if (isTie()) {
      gameOver = true;
      return;
    }

    currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
  };

  const getState = () => ({
    started: players.length > 0,
    currentPlayer,
    winningLine,
    gameOver,
    isTie: gameOver && winningLine === null,
  });

  return { start, playRound, getState };
})();

// ---------- DisplayController: everything that touches the DOM ----------
const DisplayController = (function () {
  const boardEl = document.querySelector("#board");
  const messageEl = document.querySelector("#message");
  const startBtn = document.querySelector("#start-btn");
  const nameXInput = document.querySelector("#name-x");
  const nameOInput = document.querySelector("#name-o");

  const getMessage = (state) => {
    if (!state.started) return "Add your names, then start the game.";
    if (state.isTie) return "It's a tie!";
    if (state.gameOver) return `${state.currentPlayer.name} wins! 🎉`;
    return `${state.currentPlayer.name}'s turn (${state.currentPlayer.marker})`;
  };

  const render = () => {
    const board = Gameboard.getBoard();
    const state = GameController.getState();

    boardEl.innerHTML = "";

    board.forEach((mark, index) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cell";
      cell.dataset.index = index;
      cell.textContent = mark;
      cell.setAttribute(
        "aria-label",
        mark ? `Square ${index + 1}, ${mark}` : `Square ${index + 1}, empty`
      );

      if (mark) cell.classList.add(mark.toLowerCase());
      if (state.winningLine && state.winningLine.includes(index)) {
        cell.classList.add("win");
      }

      // can't click before start, after the game ends, or on a taken spot
      cell.disabled = !state.started || state.gameOver || mark !== "";

      boardEl.appendChild(cell);
    });

    messageEl.textContent = getMessage(state);
    startBtn.textContent = state.started ? "Restart" : "Start game";
  };

  // One listener on the board handles every square click
  boardEl.addEventListener("click", (event) => {
    const cell = event.target.closest(".cell");
    if (!cell) return;
    GameController.playRound(Number(cell.dataset.index));
    render();
  });

  startBtn.addEventListener("click", () => {
    GameController.start(nameXInput.value.trim(), nameOInput.value.trim());
    render();
  });

  render(); // first draw: empty board
})();