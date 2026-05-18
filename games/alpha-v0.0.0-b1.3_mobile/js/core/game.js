const canvas = document.getElementById("gameCanvas");
let mouseWorldX = 0, mouseWorldY = 0;
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  // ¡AÑADE ESTA LÍNEA AQUÍ ABAJO!
  if (typeof updateButtonPositions === "function") {
    updateButtonPositions(canvas.width, canvas.height);
  }
}

canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const screenX = (e.clientX - rect.left) * (canvas.width / rect.width);
  const screenY = (e.clientY - rect.top) * (canvas.height / rect.height);
  mouseWorldX = screenX + camera.x;
  mouseWorldY = screenY + camera.y;
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const bgImage = new Image();
bgImage.src = "./assets/backgrounds/level1.png";

const levelMusic = new Audio("./assets/backgrounds/level1.mp3");
levelMusic.loop = true;
levelMusic.volume = 0.7;

function startMusic() {
  levelMusic.play().catch(() => {});
}

window.addEventListener("pointerdown", startMusic, { once: true });
window.addEventListener("keydown", startMusic, { once: true });

const tileSprites = {
  arena: "./assets/tiles/arena.png",
  rampa_arena_derecha: "./assets/tiles/rampa_arena_derecha.png",
  rampa_arena_izquierda: "./assets/tiles/rampa_arena_izquierda.png",
  suelo: "./assets/tiles/suelo.png",
  rampa_cesped_derecha: "./assets/tiles/rampa_cesped_derecha.png",
  rampa_cesped_izquierda: "./assets/tiles/rampa_cesped_izquierda.png",
  colision: "./assets/tiles/colision.png",
  puente: "./assets/tiles/puente.png"   // <-- NUEVO
};

const objectSprites = {
  orbes: "./assets/tiles/orbes.png",
  pad: "./assets/tiles/pad.png"
};

const tileImages = {};
for (const key in tileSprites) {
  const img = new Image();
  img.src = tileSprites[key];
  tileImages[key] = img;
}

const objectImages = {};
for (const key in objectSprites) {
  const img = new Image();
  img.src = objectSprites[key];
  objectImages[key] = img;
}

let lastTime = 0;
let attackCooldown = 0;

function tryAttack() {
  if (attackCooldown > 0 || player.attacking) return;
  player.attacking = true;
  player.frame = 0;
  player.frameTimer = 0;
  attackCooldown = 0.45;
}

window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "z") tryAttack();
});

function updateAttack(dt) {
  if (player.attacking) {
    attackCooldown -= dt;
    if (attackCooldown <= 0) {
      player.attacking = false;
      attackCooldown = 0;
      // Forzar que la animación de ataque termine antes de volver a idle
      if (player.animation === "attack") player.frame = 0;
    }
  } else if (attackCooldown > 0) {
    attackCooldown -= dt;
    if (attackCooldown < 0) attackCooldown = 0;
  }
}

function drawBackground() {
  if (bgImage.complete && bgImage.naturalWidth > 0) {
    ctx.drawImage(bgImage, -camera.x * 0.25, 0, world.width, canvas.height);
  } else {
    ctx.fillStyle = "#9ed7f0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
}

function drawTile(tile) {
  const img = tileImages[tile.type];
  if (!img || !img.complete || !img.naturalWidth) return;
  const x = tile.x - camera.x;
  const y = tile.y - camera.y;
  ctx.drawImage(img, x, y, tile.width, tile.height);
}

function drawOrb(orb) {
  if (orb.collected) return;
  const img = objectImages.orbes;
  const x = orb.x - camera.x;
  const y = orb.y - camera.y;
  if (img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, x, y, orb.width, orb.height);
  } else {
    ctx.fillStyle = "#ffd84d";
    ctx.beginPath();
    ctx.arc(x + 16, y + 16, 10, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPad(p) {
  const img = objectImages.pad;
  const x = p.x - camera.x;
  const y = p.y - camera.y;
  if (img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, x, y, p.width, p.height);
  } else {
    ctx.fillStyle = "#4da3ff";
    ctx.fillRect(x, y, p.width, p.height);
  }
}

function drawEnemy(e) {
  const x = e.x - camera.x;
  const y = e.y - camera.y;
  ctx.fillStyle = "#6fbf4c";
  ctx.fillRect(x, y, e.width, e.height);
  ctx.fillStyle = "#2c5e1a";
  ctx.fillRect(x + 10, y + 10, 8, 8);
  ctx.fillRect(x + e.width - 18, y + 10, 8, 8);
}

function drawPlayer() {
  const screenX = player.x - camera.x;
  const screenY = player.y - camera.y;
  const drawW = 96;
  const drawH = 96;
  const blink = player.invulnerable > 0 && Math.floor(performance.now() / 80) % 2 === 0;
  if (!blink) {
    drawSprite(
      ctx,
      player.animation,
      player.frame,
      screenX - 16,
      screenY - 16,
      drawW,
      drawH,
      player.facing === -1
    );
  }
}

// Nueva UI con barra de vida
function drawUI(ctx, canvas) {
  ctx.save();
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.fillRect(18, 18, 270, 130);

  ctx.fillStyle = "#ffffff";
  ctx.font = "16px Arial";
  ctx.fillText("DANI WORLD", 30, 42);
  ctx.fillText(`Energía: ${Math.round(player.energy)} / ${Math.round(player.maxEnergy)}`, 30, 64);
  ctx.fillText(`Orbes: ${world.orbCollected} / ${world.orbCount}`, 30, 86);
  ctx.fillText(`Enemigos: ${world.enemiesDefeated}`, 30, 108);

  // Barra de vida
  const healthPercent = player.health / player.maxHealth;
  ctx.fillStyle = "#500000";
  ctx.fillRect(30, 122, 200, 18);
  ctx.fillStyle = "#e03a3a";
  ctx.fillRect(30, 122, 200 * healthPercent, 18);
  ctx.strokeStyle = "#ffffff";
  ctx.strokeRect(30, 122, 200, 18);
  ctx.fillStyle = "#ffffff";
  ctx.fillText("Vida", 240, 138);

  ctx.restore();
}

function gameLoop(timestamp) {
  const dt = Math.min(0.033, (timestamp - lastTime) / 1000 || 0.016);
  lastTime = timestamp;

  updateAttack(dt);
  updatePhysics(world);
  updateAnimation(dt);
  updateParticles(dt);
  camera.follow(player, canvas, world);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBackground();

  for (const solid of world.solids) drawTile(solid);
  for (const tile of world.platforms) drawTile(tile);
  for (const orb of world.orbs) drawOrb(orb);
  for (const pad of world.pads) drawPad(pad);
  for (const enemy of world.enemies) drawEnemy(enemy);
  
  drawPlayer();
  drawParticles(ctx, camera);
  drawUI(ctx, canvas);
  
  // ¡AÑADE ESTA LÍNEA JUSTO AQUÍ!
  if (typeof drawVirtualControls === "function") {
    drawVirtualControls(ctx);
  }

if (debugMode) {
  ctx.save();
  ctx.font = "14px monospace";
  ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
  ctx.fillRect(10, canvas.height - 110, 280, 100);
  ctx.fillStyle = "#0f0";
  ctx.fillText(`Player: (${Math.floor(player.x)}, ${Math.floor(player.y)})`, 20, canvas.height - 85);
  ctx.fillText(`Mouse: (${Math.floor(mouseWorldX)}, ${Math.floor(mouseWorldY)})`, 20, canvas.height - 65);
  ctx.fillText(`Vel: (${player.vx.toFixed(1)}, ${player.vy.toFixed(1)})`, 20, canvas.height - 45);
  ctx.fillText(`Camera: (${Math.floor(camera.x)}, ${Math.floor(camera.y)})`, 20, canvas.height - 25);
  ctx.restore();
}

  requestAnimationFrame(gameLoop);
}