# Tic Tac Toe

A dreamy pastel Tic Tac Toe game you can play in your browser. Built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-tic-tac-toe) JavaScript course.

**[Play it live](https://zakiya3037.github.io/tic-tac-toe/)**

## Features

- Two players with custom names
- Start and Restart button
- Win detection for all 8 winning lines (3 rows, 3 columns, 2 diagonals)
- Tie detection
- Taken squares can't be clicked again
- Winning squares glow
- Responsive layout that works on phones
- Keyboard accessible, and respects reduced-motion settings

## How to play

1. Enter both player names (or leave them blank).
2. Click **Start game**.
3. Take turns clicking squares. Player 1 is X and goes first.
4. Get three in a row to win.
5. Click **Restart** to play again.

## What I practiced

- **Factory functions:** `createPlayer` makes each player.
- **Module pattern (IIFE):** `Gameboard`, `GameController` and `DisplayController` each exist only once and keep their data private.
- **Separation of concerns:** the game logic never touches the DOM. Only `DisplayController` does.
- **Event delegation:** one click listener on the board handles all 9 squares.
- **Data over repetition:** the winning combinations are stored in an array instead of many `if` statements.

## Project structure

```
tic-tac-toe/
├── index.html   # page structure
├── style.css    # pastel design
└── script.js    # game logic and display
```

## Run it locally

```bash
git clone https://github.com/zakiya3037/tic-tac-toe.git
cd tic-tac-toe
```

Then open `index.html` in your browser. No install needed.

## Ideas for later

- Play against the computer
- Score counter across rounds
- Sound effects

## Credits

Project idea from [The Odin Project](https://www.theodinproject.com/).