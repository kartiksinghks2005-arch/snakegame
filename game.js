const stage = document.querySelector(".stage");
const scoreEl = document.querySelector(".score");
const tileSize = 20;
const stageSize = 20; // 20x20 grid

let snake, direction, food, score, gameLoop;

// Initialize game
function init() {
  snake = [{ x: 10, y: 10 }];
  direction = { x: 0, y: 0 }; // stays still until key pressed
  food = randomFood();
  score = 0;
  scoreEl.textContent = score;

  clearInterval(gameLoop);
  gameLoop = setInterval(step, 150);

  draw();
}

// Place food at random location (avoid spawning on snake)
function randomFood() {
  let newFood;
  do {
    newFood = {
      x: Math.floor(Math.random() * stageSize),
      y: Math.floor(Math.random() * stageSize),
    };
  } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
  return newFood;
}

// Game step
function step() {
  // 🚨 Don’t move until direction chosen
  if (direction.x === 0 && direction.y === 0) return;

  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

  // Check wall collision
  if (head.x < 0 || head.y < 0 || head.x >= stageSize || head.y >= stageSize) {
    return gameOver();
  }

  // Check self collision (skip index 0 = head)
  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      return gameOver();
    }
  }

  // Add new head
  snake.unshift(head);

  // Check food collision
  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    food = randomFood();
  } else {
    snake.pop();
  }

  draw();
}

// Draw snake + food
function draw() {
  stage.innerHTML = "";

  // Snake
  snake.forEach((segment, index) => {
    const div = document.createElement("div");
    div.className = "tile snake" + (index === 0 ? " head" : "");
    div.style.width = div.style.height = tileSize + "px";
    div.style.left = segment.x * tileSize + "px";
    div.style.top = segment.y * tileSize + "px";
    stage.appendChild(div);
  });

  // Food
  const foodDiv = document.createElement("div");
  foodDiv.className = "tile food";
  foodDiv.style.width = foodDiv.style.height = tileSize + "px";
  foodDiv.style.left = food.x * tileSize + "px";
  foodDiv.style.top = food.y * tileSize + "px";
  stage.appendChild(foodDiv);

  // Resize stage
  stage.style.width = stageSize * tileSize + "px";
  stage.style.height = stageSize * tileSize + "px";
}

// Handle keyboard input
document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp":
      if (direction.y === 0) direction = { x: 0, y: -1 };
      break;
    case "ArrowDown":
      if (direction.y === 0) direction = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
      if (direction.x === 0) direction = { x: -1, y: 0 };
      break;
    case "ArrowRight":
      if (direction.x === 0) direction = { x: 1, y: 0 };
      break;
  }
});

// Game Over handling
function gameOver() {
  clearInterval(gameLoop);
  showGameOver();
}

function showGameOver() {
  document.getElementById("gameOver").classList.add("show");
}

function restartGame() {
  document.getElementById("gameOver").classList.remove("show");
  init();
}

// Start game
init();
