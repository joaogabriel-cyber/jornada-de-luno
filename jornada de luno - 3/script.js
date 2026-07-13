const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
  x: 50,
  y: 360,
  radius: 20,
  color: "gold",
  dx: 0,
  dy: 0,
  speed: 4,
  
  jumpForce: 100,
  onGround: false,
  lives: 3,
  checkpoint: null
};

let gravity = 1;
let keys = {};

let currentLevel = 0;

let platforms = [];
let obstacles = [];
let enemies = [];
let checkpoints = [];

let gameState = "start"; // "start", "playing", "gameover", "victory"

const levels = [
  {
    background: "#222831",
    platforms: [
      { x: 0, y: 400, width: 800, height: 40 },
      { x: 120, y: 320, width: 120, height: 20 },
      { x: 300, y: 280, width: 140, height: 20 },
      { x: 500, y: 220, width: 120, height: 20 },
      { x: 650, y: 150, width: 120, height: 20 }
    ],
    obstacles: [
      { x: 180, y: 380, width: 40, height: 20 },
      { x: 690, y: 130, width: 40, height: 20 }
    ],
    enemies: [
      { x: 320, y: 250, width: 30, height: 30, dx: 1.25, range: [300, 440] }
    ],
    checkpoints: [
    ]
  },
{
  background: "#1b262c",
  platforms: [
    { x: 0, y: 400, width: 800, height: 40 },
    { x: 150, y: 340, width: 150, height: 20 },
    { x: 370, y: 300, width: 150, height: 20 },
    { x: 590, y: 230, width: 140, height: 20 },
    { x: 700, y: 150, width: 140, height: 20 },
  ],
  obstacles: [
    { x: 210, y: 380, width: 40, height: 20 },
    { x: 400, y: 280, width: 40, height: 20 }
  ],
  enemies: [
    { x: 620, y: 200, width: 30, height: 30, dx: 1.5, range: [600, 740] },
    { x: 160, y: 310, width: 30, height: 30, dx: 1.5, range: [150, 300] }
  ],
  checkpoints: [
    { x: 600, y: 220, width: 40, height: 20 }
  ]
},

   {
    background: "#0f4c75",
    platforms: [
      { x: 0, y: 400, width: 800, height: 40 },
      { x: 100, y: 340, width: 80, height: 20 },
      { x: 250, y: 290, width: 80, height: 20 },
      { x: 400, y: 220, width: 100, height: 20 },
      { x: 550, y: 190, width: 80, height: 20 },
      { x: 700, y: 140, width: 80, height: 20 }
    ],
    obstacles: [
      { x: 150, y: 380, width: 40, height: 20 },
      { x: 440, y: 200, width: 30, height: 20 }
    ],
    enemies: [
      { x: 270, y: 260, width: 30, height: 30, dx: 0.5, range: [250, 330] },
      { x: 700, y: 110, width: 30, height: 30, dx: 0.5, range: [690, 770] }
    ],
    checkpoints: [
      { x: 550, y: 170, width: 40, height: 20 }
    ]
  },

  // Fase 4 - Plataformas móveis e buracos
  {
    background: "#16213e",
    platforms: [
      { x: 0, y: 400, width: 300, height: 40 },
      { x: 400, y: 390, width: 120, height: 20 },
      { x: 550, y: 330, width: 100, height: 20 },
      { x: 680, y: 240, width: 100, height: 20 },
      { x: 500, y: 155, width: 100, height: 20 },
      { x: 600, y: 60, width: 100, height: 20 },

    ],
    obstacles: [
      { x: 330, y: 380, width: 40, height: 20 },
      { x: 590, y: 310, width: 25, height: 20 }
    ],
    enemies: [
      { x: 400, y: 360, width: 30, height: 30, dx: 1, range: [400, 500] },
      { x: 680, y: 210, width: 30, height: 30, dx: 1, range: [680, 780] }
    ],
    checkpoints: [
      { x: 680, y: 220, width: 40, height: 20 }
    ]
  },

  // Fase 5 - Inimigos sincronizados
  {
    background: "#1a1a2e",
    platforms: [
      { x: 0, y: 400, width: 800, height: 40 },
      { x: 100, y: 320, width: 100, height: 20 },
      { x: 250, y: 280, width: 100, height: 20 },
      { x: 400, y: 240, width: 100, height: 20 },
      { x: 550, y: 200, width: 100, height: 20 },
      { x: 700, y: 160, width: 100, height: 20 }
    ],
    obstacles: [
      { x: 200, y: 380, width: 40, height: 20 },
      { x: 460, y: 220, width: 30, height: 20 }
    ],
    enemies: [
      { x: 250, y: 250, width: 30, height: 30, dx: 1.75, range: [250, 350] },
      { x: 550, y: 170, width: 30, height: 30, dx: 1.75, range: [550, 650] }
    ],
    checkpoints: [
      { x: 400, y: 220, width: 40, height: 20 }
    ]
  },

  // Fase 6 - Plataformas longes, pulos difíceis

  {
    background: "#0b132b",
    platforms: [
      { x: 0, y: 400, width: 200, height: 40 },
      { x: 230, y: 340, width: 60, height: 20 },
      { x: 360, y: 270, width: 100, height: 20 },
      { x: 480, y: 200, width: 100, height: 20 },
      { x: 600, y: 140, width: 60, height: 20 },
      { x: 720, y: 100, width: 60, height: 20 }
    ],
    obstacles: [
      { x: 170, y: 380, width: 30, height: 20 },
      { x: 540, y: 180, width: 40, height: 20 }
    ],
    enemies: [
      { x: 360, y: 240, width: 30, height: 30, dx: 1.5, range: [360,460] }
    ],
    checkpoints: [
      { x: 600, y: 120, width: 40, height: 20 }
    ]
  },

  // Fase 7 - final (plataformas mínimas, obstáculos e inimigos juntos)
  {
    background: "#050505",
    platforms: [
      { x: 0, y: 400, width: 150, height: 40 },
      { x: 200, y: 340, width: 80, height: 20 },
      { x: 300, y: 280, width: 110, height: 20 },
      { x: 400, y: 220, width: 80, height: 20 },
      { x: 500, y: 160, width: 110, height: 20 },
      { x: 700, y: 100, width: 35, height: 20 },
   
    ],
    obstacles: [
      { x: 250, y: 320, width: 30, height: 20 },
      { x: 455, y: 200, width: 25, height: 20 },
      
    ],
    enemies: [
      { x: 330, y: 250, width: 30, height: 30, dx: 2, range: [300, 400] },
      { x: 500, y: 130, width: 30, height: 30, dx:2, range: [500, 610] }
    ],
    checkpoints: [
      { x: 400, y: 205, width: 40, height: 20 }
    ]
  }
];


// Carrega o nível atual
function loadLevel(levelIndex) {
  const level = levels[levelIndex];
  platforms = level.platforms;
  obstacles = level.obstacles;
  enemies = level.enemies;
  checkpoints = level.checkpoints;
  player.dx = 0;
  player.dy = 0;
  player.onGround = false;

  if (player.checkpoint) {
    player.x = player.checkpoint.x + player.radius;
    player.y = player.checkpoint.y - player.radius;
  } else {
    player.x = 50;
    player.y = 360;
  }
}

function update() {
  if (gameState !== "playing") return;

  // Movimento horizontal
  if (keys["ArrowLeft"]) {
    player.dx = -player.speed;
  } else if (keys["ArrowRight"]) {
    player.dx = player.speed;
  } else {
    player.dx = 0;
  }

  // Pular
  if (keys["ArrowUp"] && player.onGround) {
    player.dy = -player.jumpForce;
    player.onGround = false;
  }
// Movimento horizontal
if (keys["ArrowLeft"] || keys["a"] || keys["A"]) {
  player.dx = -player.speed;
} else if (keys["ArrowRight"] || keys["d"] || keys["D"]) {
  player.dx = player.speed;
} else {
  player.dx = 0;
}

// Pular
if ((keys["ArrowUp"] || keys["w"] || keys["W"]) && player.onGround) {
  player.dy = -player.jumpForce;
  player.onGround = false;
}

  // Aplicar gravidade
  player.dy += gravity;

  // Atualizar posição
  player.x += player.dx;
  player.y += player.dy;

  // Colisão com plataformas
  player.onGround = false;
  for (let plat of platforms) {
    if (
      player.x + player.radius > plat.x &&
      player.x - player.radius < plat.x + plat.width &&
      player.y + player.radius > plat.y &&
      player.y + player.radius < plat.y + plat.height &&
      player.dy >= 0
    ) {
      player.y = plat.y - player.radius;
      player.dy = 0;
      player.onGround = true;
    }
  }

  // Limitar personagem dentro da tela
  if (player.x - player.radius < 0) player.x = player.radius;
  if (player.x + player.radius > canvas.width) player.x = canvas.width - player.radius;
  if (player.y - player.radius < 0) player.y = player.radius;
  if (player.y + player.radius > canvas.height) {
    loseLife();
  }

  // Colisão com obstáculos
  for (let obs of obstacles) {
    if (
      player.x + player.radius > obs.x &&
      player.x - player.radius < obs.x + obs.width &&
      player.y + player.radius > obs.y &&
      player.y - player.radius < obs.y + obs.height
    ) {
      loseLife();
    }
  }

  // Atualizar inimigos
  for (let enemy of enemies) {
    enemy.x += enemy.dx;
    if (enemy.x < enemy.range[0] || enemy.x + enemy.width > enemy.range[1]) {
      enemy.dx *= -1;
    }
    // Colisão com player
    if (
      player.x + player.radius > enemy.x &&
      player.x - player.radius < enemy.x + enemy.width &&
      player.y + player.radius > enemy.y &&
      player.y - player.radius < enemy.y + enemy.height
    ) {
      loseLife();
    }
  }

  // Verificar checkpoints
  for (let cp of checkpoints) {
    if (
      player.x + player.radius > cp.x &&
      player.x - player.radius < cp.x + cp.width &&
      player.y + player.radius > cp.y &&
      player.y - player.radius < cp.y + cp.height
    ) {
      player.checkpoint = { x: cp.x, y: cp.y };
    }
  }

  // Verificar porta de saída no canto superior direito
  if (
    player.x + player.radius > canvas.width - 40 &&
    player.y - player.radius < 60
  ) {
    currentLevel++;
    player.checkpoint = null;
    if (currentLevel >= levels.length) {
      gameState = "victory";
    } else {
      loadLevel(currentLevel);
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Telas especiais
  if (gameState === "start") {
    ctx.fillStyle = "#222831";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "gold";
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("🎬 Jogo da Bola - Plataforma 🎬", canvas.width / 2, canvas.height / 2 - 40);
    ctx.font = "24px Arial";
    ctx.fillText("Use ← → para mover e ↑ para pular", canvas.width / 2, canvas.height / 2);
    ctx.fillText("Pressione ENTER para começar", canvas.width / 2, canvas.height / 2 + 40);
    ctx.textAlign = "start";
    return;
  }

  if (gameState === "victory") {
    ctx.fillStyle = "#222831";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "gold";
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("🎉 Parabéns! Você venceu o jogo! 🎉", canvas.width / 2, canvas.height / 2 - 40);
    ctx.font = "24px Arial";
    ctx.fillText("Pressione R para jogar novamente", canvas.width / 2, canvas.height / 2 + 20);
    ctx.textAlign = "start";
    return;
  }

  if (gameState === "gameover") {
    ctx.fillStyle = "#222831";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "red";
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("💀 Game Over 💀", canvas.width / 2, canvas.height / 2 - 40);
    ctx.font = "24px Arial";
    ctx.fillText("Pressione R para tentar novamente", canvas.width / 2, canvas.height / 2 + 20);
    ctx.textAlign = "start";
    return;
  }

  // Fundo do nível
  ctx.fillStyle = levels[currentLevel].background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Bola do player com gradiente dourado e sombra para volume
  let gradient = ctx.createRadialGradient(player.x - 5, player.y - 5, player.radius * 0.2, player.x, player.y, player.radius);
  gradient.addColorStop(0, "#ffd700");    // ouro brilhante
  gradient.addColorStop(1, "#b8860b");    // dourado escuro
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fill();

  // Sombra para volume
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fill();

  // Reset sombra para não afetar o resto
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  // Plataformas (cinza metálico com gradiente e borda)
  platforms.forEach(p => {
    let platGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.height);
    platGrad.addColorStop(0, "#666");
    platGrad.addColorStop(1, "#222");
    ctx.fillStyle = platGrad;
    ctx.fillRect(p.x, p.y, p.width, p.height);

    ctx.strokeStyle = "#aaa";
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y, p.width, p.height);
  });

  // Obstáculos em vermelho vibrante
  ctx.fillStyle = "red";
  obstacles.forEach(o => ctx.fillRect(o.x, o.y, o.width, o.height));

  // Inimigos verdes com leve sombra para volume
  enemies.forEach(e => {
    ctx.fillStyle = "#008000";
    ctx.shadowColor = "rgba(0,50,0,0.8)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;
    ctx.fillRect(e.x, e.y, e.width, e.height);
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
  });

  // Checkpoints em azul claro com brilho
  checkpoints.forEach(c => {
    let cpGrad = ctx.createRadialGradient(c.x + c.width/2, c.y + c.height/2, 5, c.x + c.width/2, c.y + c.height/2, 20);
    cpGrad.addColorStop(0, "#00ffff");
    cpGrad.addColorStop(1, "transparent");
    ctx.fillStyle = cpGrad;
    ctx.fillRect(c.x, c.y, c.width, c.height);
  });

  // Porta de saída no canto superior direito (uma porta dourada)
  ctx.fillStyle = "#daa520";
  ctx.fillRect(canvas.width - 40, 20, 30, 50);
  ctx.strokeStyle = "#b8860b";
  ctx.lineWidth = 3;
  ctx.strokeRect(canvas.width - 40, 20, 30, 50);

  // Vidas na tela
  ctx.fillStyle = "gold";
  ctx.font = "20px Arial";
  ctx.fillText(`Vidas: ${player.lives}`, 20, 30);
  ctx.fillText(`Fase: ${currentLevel + 1}/${levels.length}`, 20, 60);
}

function loseLife() {
  player.lives--;
  if (player.lives <= 0) {
    gameState = "gameover";
  } else {
    // Reinicia posição no checkpoint ou início
    if (player.checkpoint) {
      player.x = player.checkpoint.x + player.radius;
      player.y = player.checkpoint.y - player.radius;
    } else {
      player.x = 50;
      player.y = 360;
    }
    player.dx = 0;
    player.dy = 0;
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

window.addEventListener("keydown", e => {
  keys[e.key] = true;

  if (gameState === "start" && e.key === "Enter") {
    gameState = "playing";
    loadLevel(currentLevel);
  }

  if ((gameState === "gameover" || gameState === "victory") && (e.key === "r" || e.key === "R")) {
    gameState = "start";
    currentLevel = 0;
    player.lives = 3;
    player.checkpoint = null;
  }
});

window.addEventListener("keyup", e => {
  keys[e.key] = false;
});

loadLevel(currentLevel);
gameLoop();
document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});
// Controles móveis
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const jumpBtn = document.getElementById("jumpBtn");

// Esquerda
leftBtn.addEventListener("touchstart", () => keys["ArrowLeft"] = true);
leftBtn.addEventListener("touchend", () => keys["ArrowLeft"] = false);

// Direita
rightBtn.addEventListener("touchstart", () => keys["ArrowRight"] = true);
rightBtn.addEventListener("touchend", () => keys["ArrowRight"] = false);

// Pular
jumpBtn.addEventListener("touchstart", () => keys["ArrowUp"] = true);
jumpBtn.addEventListener("touchend", () => keys["ArrowUp"] = false);
