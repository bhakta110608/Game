const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const btnUp = document.getElementById("btnUp");
const btnDown = document.getElementById("btnDown");
const btnRestart = document.getElementById("btnRestart");

function resizeCanvas() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let player, obstacles, score, gameOver, lastObstacleTime;
let obstacleInterval = 1500;

function resetGame() {
  player = { x: 50, y: 100, width: 30, height: 30, color: "lime" };
  obstacles = [];
  score = 0;
  gameOver = false;
  lastObstacleTime = 0;
  btnRestart.style.display = "none"; // sembunyikan tombol restart
  gameLoop();
}

function getSpeed() {
  return 5 + Math.floor(score / 5) * 0.5;
}

function moveUp() {
  if (player.y > 0) player.y -= 30;
}
function moveDown() {
  if (player.y < canvas.height - player.height) player.y += 30;
}

// Keyboard
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") moveUp();
  if (e.key === "ArrowDown") moveDown();
});

// Tombol analog
btnUp.addEventListener("click", moveUp);
btnDown.addEventListener("click", moveDown);

// Restart
btnRestart.addEventListener("click", resetGame);

function drawPlayer() {
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawObstacles() {
  for (let obs of obstacles) {
    ctx.fillStyle = "red";
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
  }
}

function updateObstacles() {
  let speed = getSpeed();
  for (let obs of obstacles) {
    obs.x -= speed;
    if (obs.x + obs.width < 0) {
      obstacles.splice(obstacles.indexOf(obs), 1);
      score++;
    }

    // Cek tabrakan
    if (
      player.x < obs.x + obs.width &&
      player.x + player.width > obs.x &&
      player.y < obs.y + obs.height &&
      player.y + player.height > obs.y
    ) {
      gameOver = true;
    }
  }

  // Spawn obstacle
  if (performance.now() - lastObstacleTime > obstacleInterval) {
    let height = 40 + Math.random() * 100;
    let y = Math.random() * (canvas.height - height);
    obstacles.push({ x: canvas.width, y: y, width: 20, height: height });
    lastObstacleTime = performance.now();
  }
}

function gameLoop() {
  if (gameOver) {
    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.fillText("Game Over!", canvas.width / 2 - 60, canvas.height / 2);
    ctx.fillText("Skor: " + score, canvas.width / 2 - 40, canvas.height / 2 + 40);

    btnRestart.style.display = "block"; // tampilkan tombol restart
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawPlayer();
  drawObstacles();
  updateObstacles();

  ctx.fillStyle = "white";
  ctx.font = "16px Arial";
  ctx.fillText("Skor: " + score, 10, 20);
  ctx.fillText("Speed: " + getSpeed().toFixed(1), 10, 40);

  requestAnimationFrame(gameLoop);
}

// Mulai game pertama kali
resetGame();
