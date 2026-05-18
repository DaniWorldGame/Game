const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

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
    }
  } else if (attackCooldown > 0) {
    attackCooldown -= dt;
    if (attackCooldown < 0) attackCooldown = 0;
  }
}

function drawPlatforms() {
  for (const p of world.platforms) {
    const x = p.x - camera.x;
    const y = p.y - camera.y;
    ctx.fillStyle = "#303a5f";
    ctx.fillRect(x, y, p.width, p.height);
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(x, y, p.width, 5);
  }
}

function drawPlayer() {
  const screenX = player.x - camera.x;
  const screenY = player.y - camera.y;
  const drawW = 96;
  const drawH = 96;

  const blink = player.invulnerable > 0 && Math.floor(performance.now() / 80) % 2 === 0;
  if (!blink) {
    drawSprite(ctx, player.animation, player.frame, screenX - 16, screenY - 16, drawW, drawH, player.facing === -1);
  }
}

function drawBackground() {
  ctx.fillStyle = "#0d1324";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function gameLoop(timestamp) {
  const dt = Math.min(0.033, (timestamp - lastTime) / 1000 || 0.016);
  lastTime = timestamp;

  updateAttack(dt);
  updatePhysics(world);
  updateAnimation(dt);
  camera.follow(player, canvas, world);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBackground();
  drawPlatforms();
  drawPlayer();
  drawUI(ctx, canvas);

  requestAnimationFrame(gameLoop);
}
