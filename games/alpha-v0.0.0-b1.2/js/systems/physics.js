function rectsOverlap(a, b) {
  return a.x < b.x + b.width &&
         a.x + a.width > b.x &&
         a.y < b.y + b.height &&
         a.y + a.height > b.y;
}

function resolveCollisions(world) {
  player.onGround = false;

  player.x += player.vx;
  for (const p of world.platforms) {
    if (rectsOverlap(player, p)) {
      if (player.vx > 0) player.x = p.x - player.width;
      if (player.vx < 0) player.x = p.x + p.width;
      player.vx = 0;
    }
  }

  player.y += player.vy;
  for (const p of world.platforms) {
    if (rectsOverlap(player, p)) {
      if (player.vy > 0) {
        player.y = p.y - player.height;
        player.vy = 0;
        player.onGround = true;
      } else if (player.vy < 0) {
        player.y = p.y + p.height;
        player.vy = 0;
      }
    }
  }
}

function updatePhysics(world) {
  const left = isDown("a", "arrowleft");
  const right = isDown("d", "arrowright");
  const jump = isDown("w", "arrowup", " ");
  const down = isDown("s", "arrowdown");
  const run = isDown("shift");

  player.crouching = down && player.onGround;
  player.upLooking = jump && player.onGround && !down;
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

  const speedCap = player.rolling ? player.runSpeed : (run ? player.runSpeed : player.maxSpeed);

  if (player.vx > speedCap) player.vx = speedCap;
  if (player.vx < -speedCap) player.vx = -speedCap;

  if (!(left || right)) {
    if (player.onGround) {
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
  }

  if (jump && player.onGround && !player.crouching && !player.attacking) {
    player.vy = -player.jumpPower;
    player.onGround = false;
  }

  player.vy += world.gravity;
  if (player.vy > 16) player.vy = 16;

  resolveCollisions(world);

  player.energy = Math.min(player.maxEnergy, player.energy + 0.08);

  if (player.invulnerable > 0) {
    player.invulnerable -= 0.016;
    if (player.invulnerable < 0) player.invulnerable = 0;
  }
}
