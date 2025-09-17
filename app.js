// Select DOM elements
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-game-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

// Winning combinations (row, column, diagonal indices)
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
];

// Game state variables
let count = 0;      // Track number of moves
let turnO = false;  // Track player turn (false = X, true = O)

/**
 * Show draw message if all boxes are filled.
 */
const checkDraw = () => {
    if (count >= 9) {
        msg.innerText = `The Game is a draw.`;
        msgContainer.classList.remove("hide");
    }
};

/**
 * Disable all boxes after win/draw.
 */
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
        box.style.color = "black";
    }
};

/**
 * Reset all boxes to empty for a new game.
 */
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "#ffffc7";
    }
};

/**
 * Display winner and stop the game.
 */
const showWinner = (winner) => {
    disableBoxes();
    msg.innerText = `🎉 Congratulations, Winner is: ${winner}`;
    msgContainer.classList.remove("hide");
};

/**
 * Check for a winner after each move.
 */
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos1Val === pos3Val) {
                showWinner(pos1Val);
                return; // Exit after finding a winner
            }
        }
    }
    // If no winner and all boxes filled => draw
    if (count === 9) checkDraw();
};

/**
 * Add event listeners to each game box.
 */
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        // Assign mark based on turn
        if (turnO) {
            box.innerText = "O";
            box.style.color = "#53020a";
            box.style.backgroundColor = "#12cdae"; // O styling
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#600000";
            box.style.backgroundColor = "#aecd12"; // X styling
            turnO = true;
        }

        // Prevent further clicks on this box
        box.disabled = true;
        count++;

        // Check for win/draw after every move
        checkWinner();
    });
});

/**
 * Reset game state to start fresh.
 */
const reset = () => {
    turnO = false;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

// Attach event listeners for Reset and New Game buttons
newGameBtn.addEventListener("click", reset);
resetBtn.addEventListener("click", reset);