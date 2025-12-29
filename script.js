const board = document.querySelector(".game-board");
const blockHeight = 30;
const blockWidth = 30;

const blocks = [];
let direction = "right";
let intervalId = null;

const col = Math.floor(board.clientWidth / blockWidth);
const row = Math.floor(board.clientHeight / blockHeight);

snake = [
  {
    x: 1,
    y: 1,
  },
];

for (let i = 0; i < row; i++) {
  for (let j = 0; j < col; j++) {
    let block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    // block.innerText = `${i}-${j}`;
    blocks[`${i}-${j}`] = block;
  }
}

function rander() {
  snake.forEach((e) => {
    blocks[`${e.x}-${e.y}`].classList.add("fill");
  });
}

intervalId = setInterval(() => {
  snake.forEach((e) => {
    blocks[`${e.x}-${e.y}`].classList.remove("fill");
  });

  let head;
  if (direction == "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction == "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction == "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction == "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  }

  if (head.x < 0 || head.x > row - 1 || head.y < 0 || head.y > col - 1) {
    alert("Game Over");
    clearInterval(intervalId);
    return;
  }

  snake.unshift(head);
  snake.pop();

  rander();
}, 400);

addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && direction !== "down") direction = "up";
  if (event.key === "ArrowDown" && direction !== "up") direction = "down";
  if (event.key === "ArrowLeft" && direction !== "right") direction = "left";
  if (event.key === "ArrowRight" && direction !== "left") direction = "right";
});
