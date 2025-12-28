const board = document.querySelector(".game-board");
const blockHeight = 30;
const blockWidth = 30;

const col = Math.floor(board.clientWidth / blockWidth);
const row = Math.floor(board.clientHeight / blockHeight);

for (let i = 1; i <= col * row; i++){
    let block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
}