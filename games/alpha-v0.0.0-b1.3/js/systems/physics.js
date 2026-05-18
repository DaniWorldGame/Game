// physics.js - Físicas y colisiones (sin lógica de enemigos)

function rectsOverlap(a, b) {
  return a.x < b.x + b.width &&
         a.x + a.width > b.x &&
         a.y < b.y + b.height &&
         a.y + a.height > b.y;
}

function getSolidTiles(world) {
  return world.platforms.filter(tile => tile.solid !== false);
}

function resolveCollisions(world) {
  const collidables = getSolidTiles(world);
  player.onGround = false;

  player.x += player.vx;
  for (const tile of collidables) {
    if (rectsOverlap(player, tile)) {
      if (player.vx > 0) player.x = tile.x - player.width;
      if (player.vx < 0) player.x = tile.x + tile.width;
      player.vx = 0;
    }
  }

  player.y += player.vy;
  for (const tile of collidables) {
    if (rectsOverlap(player, tile)) {
      if (player.vy > 0) {
        player.y = tile.y - player.height;
        player.vy = 0;
        player.onGround = true;
      } else if (player.vy < 0) {
        player.y = tile.y + tile.height;
        player.vy = 0;
      }
    }
  }
}

// Sistema de partículas simple para los orbes
let particles = [];
function createOrbParticle(x, y) {
  for (let i = 0; i < 6; i++) {
    particles.push({
      x: x,
      y: y,
      vx: (Math.random() - 0.5) * 3,
      vy: (Math.random() - 0.5) * 3 - 2,
      life: 0.5
    });
  }
}

function updateParticles(dt) {
  for (let i = 0; i < particles.length; i++) {
    particles[i].x += particles[i].vx;
    particles[i].y += particles[i].vy;
    particles[i].life -= dt;
    if (particles[i].life <= 0) {
      particles.splice(i, 1);
      i--;
    }
  }
}

function drawParticles(ctx, camera) {
  for (const p of particles) {
    ctx.fillStyle = `rgba(255, 216, 77, ${p.life * 2})`;
    ctx.fillRect(p.x - camera.x, p.y - camera.y, 4, 4);
  }
}

// Función principal de física (actualiza movimiento, gravedad, orbes, pads, y llama a enemigos)
function updatePhysics(world) {
  const left = isDown("a", "arrowleft");
  const right = isDown("d", "arrowright");
  const jump = isDown("w", "arrowup", " ");
  const down = isDown("s", "arrowdown");
  const run = isDown("shift");

  player.crouching = down && player.onGround;
  player.upLooking = isDown("w", "arrowup") && player.onGround && !down;
  player.rolling = player.crouching && Math.abs(player.vx) > 2.5;

  if (!player.attacking) {
    if (left && !right) {
      player.vx -= player.acceleration;
      player.facing = -1;
    }
    if (right && !left) {
      player.vx += player.acceleration;
      player.facing = 1;
    }
  }

  const speedCap = run ? player.runSpeed : player.maxSpeed;
  if (player.vx > speedCap) player.vx = speedCap;
  if (player.vx < -speedCap) player.vx = -speedCap;

  if (!(left || right) && player.onGround) {
    if (player.rolling) {
      player.vx *= player.rollFriction;
      if (Math.abs(player.vx) < 0.25) player.rolling = false;
    } else {
      if (player.vx > 0) {
        player.vx -= player.deceleration;
        if (player.vx < 0) player.vx = 0;
      }
      if (player.vx < 0) {
        player.vx += player.deceleration;
        if (player.vx > 0) player.vx = 0;
      }
      player.vx *= player.friction;
    }
  }

  if (jump && player.onGround && !player.crouching && !player.attacking) {
    player.vy = -player.jumpPower;
    player.onGround = false;
  }

  player.vy += world.gravity;
  if (player.vy > 16) player.vy = 16;

  resolveCollisions(world);

  // --- Llamadas a funciones de enemigos (definidas en enemies.js) ---
  if (typeof attackEnemies === 'function') attackEnemies(world);
  if (typeof updateEnemies === 'function') updateEnemies(world);

  // Recolectar orbes
  for (const orb of world.orbs) {
    if (orb.collected) continue;
    if (rectsOverlap(player, orb)) {
      orb.collected = true;
      world.orbCollected += 1;
      createOrbParticle(orb.x + 16, orb.y + 16);
    }
  }

  // Pads de salto
  for (const p of world.pads) {
    if (!p.active) continue;
    const onPad = player.x + player.width > p.x &&
                  player.x < p.x + p.width &&
                  player.y + player.height <= p.y + 18 &&
                  player.y + player.height >= p.y - 12 &&
                  player.vy >= 0;
    if (onPad) {
      player.vy = p.boost;
    }
  }

  // Reducir tiempo de invulnerabilidad
  if (player.invulnerable > 0) {
    player.invulnerable -= 1 / 60;
  }
}