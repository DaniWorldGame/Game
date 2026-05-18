// enemies.js - Lógica de enemigos

function makeEnemy(x, y) {
  return {
    x: x,
    y: y,
    width: 48,
    height: 48,
    vx: 0.8,
    health: 1,
    direction: 1,
    patrolLeft: x - 120,
    patrolRight: x + 120
  };
}

function attackEnemies(world) {
  if (!player.attacking) return;
  if (!world.enemies || !Array.isArray(world.enemies)) return;

  const attackRange = {
    x: player.x + (player.facing === 1 ? player.width : -40),
    y: player.y,
    width: 64,
    height: 64
  };

  for (let i = 0; i < world.enemies.length; i++) {
    const e = world.enemies[i];
    if (rectsOverlap(attackRange, e)) {
      e.health -= 1;
      if (e.health <= 0) {
        world.enemies.splice(i, 1);
        world.enemiesDefeated++;
        i--;
      }
    }
  }
}

function updateEnemies(world) {
  // Si no existe o no es un array, no hacer nada
  if (!world.enemies || !Array.isArray(world.enemies)) return;

  for (const e of world.enemies) {
    e.x += e.vx * e.direction;
    if (e.x <= e.patrolLeft) {
      e.x = e.patrolLeft;
      e.direction = 1;
    }
    if (e.x + e.width >= e.patrolRight) {
      e.x = e.patrolRight - e.width;
      e.direction = -1;
    }

    if (rectsOverlap(player, e) && player.invulnerable <= 0 && !player.attacking) {
      player.health -= 15;
      player.invulnerable = 1.0;
      if (player.health <= 0) {
        alert("Game Over! Reiniciando nivel...");
        buildLevel1();
      }
    }
  }
}