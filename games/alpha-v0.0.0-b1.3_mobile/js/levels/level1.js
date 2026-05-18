// level1.js - Versión con MÁS ENEMIGOS (densidad aumentada)

const world = {
  width: 25000,
  height: 1400,
  gravity: 0.55,
  platforms: [],
  solids: [],
  orbs: [],
  pads: [],
  enemies: [],
  background: "./assets/backgrounds/level1.png",
  music: "./assets/backgrounds/level1.mp3",
  orbCount: 0,
  orbCollected: 0,
  enemiesDefeated: 0
};

// ========== FUNCIONES AUXILIARES (sin cambios) ==========
function makeTile(x, y, type, solid = true) {
  return { x, y, width: 64, height: 64, type, solid };
}
function makeOrb(x, y) {
  return { x, y, width: 32, height: 32, collected: false };
}
function makePad(x, y) {
  return { x, y, width: 64, height: 32, boost: -16, active: true };
}
function fillBelowFully(startX, endX, surfaceY) {
  for (let x = startX; x < endX; x += 64) {
    for (let y = surfaceY + 64; y < world.height; y += 64) {
      world.solids.push(makeTile(x, y, "colision", false));
    }
  }
}
function addSolidGround(startX, endX, y, type) {
  for (let x = startX; x < endX; x += 64) {
    world.platforms.push(makeTile(x, y, type, true));
  }
  fillBelowFully(startX, endX, y);
}
function addRamp(startX, startY, steps, direction, type) {
  for (let i = 0; i < steps; i++) {
    const x = startX + i * 64;
    const y = direction === "up" ? startY - i * 64 : startY + i * 64;
    world.platforms.push(makeTile(x, y, type, true));
    fillBelowFully(x, x + 64, y);
  }
}
function addFloatingPlatform(startX, y, tiles, type = "suelo", withColumns = true) {
  for (let i = 0; i < tiles; i++) {
    const x = startX + i * 64;
    world.platforms.push(makeTile(x, y, type, true));
  }
  if (withColumns) {
    for (let i = 0; i < tiles; i++) {
      const x = startX + i * 64;
      for (let yy = y + 64; yy < world.height; yy += 64) {
        world.solids.push(makeTile(x, yy, "colision", false));
      }
    }
  }
}
function addBridge(startX, y, tiles) {
  for (let i = 0; i < tiles; i++) {
    const x = startX + i * 64;
    world.platforms.push(makeTile(x, y, "puente", true));
  }
}
function addRoof(startX, endX, y, type = "suelo") {
  for (let x = startX; x < endX; x += 64) {
    world.platforms.push(makeTile(x, y, type, true));
  }
}

// ========== CONSTRUCCIÓN DEL NIVEL (ENEMIGOS AUMENTADOS) ==========
function buildLevel1() {
  world.platforms = [];
  world.solids = [];
  world.orbs = [];
  world.pads = [];
  world.enemies = [];
  world.enemiesDefeated = 0;

  // ---------------------------------------------------------
  // SECCIÓN 1: ARENA (0 - 4000)
  // ---------------------------------------------------------
  addSolidGround(0, 2560, 704, "arena");
  addRamp(2560, 704, 3, "up", "rampa_arena_derecha");
  addRamp(2752, 512, 3, "down", "rampa_arena_izquierda");
  addSolidGround(3008, 4000, 640, "arena");

  // Orbes
  for (let x = 320; x <= 2500; x += 160) world.orbs.push(makeOrb(x, 672));
  for (let x = 3100; x <= 3900; x += 160) world.orbs.push(makeOrb(x, 608));
  world.orbs.push(makeOrb(2624, 640), makeOrb(2752, 512), makeOrb(2880, 576));

  // ENEMIGOS ARENA (más frecuentes: cada 400px)
  for (let x = 400; x <= 2400; x += 400) {
    world.enemies.push(makeEnemy(x, 640));
  }
  for (let x = 3200; x <= 3800; x += 400) {
    world.enemies.push(makeEnemy(x, 576));
  }
  // Enemigos extra en zonas clave
  world.enemies.push(makeEnemy(1280, 640));
  world.enemies.push(makeEnemy(1920, 640));
  world.enemies.push(makeEnemy(3456, 576));

  // Camino oculto 1
  addRamp(2300, 704, 2, "down", "rampa_arena_izquierda");
  addSolidGround(2352, 2750, 576, "suelo");
  addRoof(2352, 2750, 512, "suelo");
  for (let x = 2400; x <= 2700; x += 64) world.orbs.push(makeOrb(x, 544));
  // Enemigos dentro del túnel
  world.enemies.push(makeEnemy(2432, 544));
  world.enemies.push(makeEnemy(2624, 544));
  addRamp(2750, 576, 2, "up", "rampa_arena_derecha");

  // ---------------------------------------------------------
  // SECCIÓN 2: COLINAS Y PUENTES (4000 - 9000)
  // ---------------------------------------------------------
  addSolidGround(4000, 5200, 640, "suelo");
  addRamp(5200, 640, 4, "up", "rampa_cesped_derecha");
  addFloatingPlatform(5500, 384, 4, "suelo", true);
  addRamp(5800, 384, 4, "down", "rampa_cesped_izquierda");
  addSolidGround(6100, 7000, 640, "suelo");

  addFloatingPlatform(7000, 400, 3, "suelo", true);
  addBridge(7200, 400, 8);
  addFloatingPlatform(7800, 400, 3, "suelo", true);
  addSolidGround(7000, 8000, 640, "suelo");

  addSolidGround(8000, 9000, 640, "suelo");
  addFloatingPlatform(8100, 480, 5, "suelo", true);
  addBridge(8300, 320, 6);
  addFloatingPlatform(8700, 480, 4, "suelo", true);

  // Orbes
  for (let x = 4100; x <= 8900; x += 200) world.orbs.push(makeOrb(x, 608));
  for (let x = 7100; x <= 7900; x += 150) world.orbs.push(makeOrb(x, 368));
  for (let x = 8200; x <= 8800; x += 200) world.orbs.push(makeOrb(x, 288));
  world.pads.push(makePad(8900, 600), makePad(8900, 440), makePad(8900, 280));

  // ENEMIGOS SECCIÓN 2 (cada 350px en suelo, más en plataformas)
  for (let x = 4200; x <= 8900; x += 350) {
    world.enemies.push(makeEnemy(x, 576));
  }
  // Enemigos en ruta alta (plataformas a 400)
  world.enemies.push(makeEnemy(7100, 336));
  world.enemies.push(makeEnemy(7450, 336));
  world.enemies.push(makeEnemy(7700, 336));
  // Enemigos en puente a 320
  world.enemies.push(makeEnemy(8350, 256));
  world.enemies.push(makeEnemy(8550, 256));
  world.enemies.push(makeEnemy(8750, 256));

  // ---------------------------------------------------------
  // SECCIÓN 3: PLATAFORMAS MÓVILES (9000 - 15000)
  // ---------------------------------------------------------
  addSolidGround(9000, 10500, 640, "suelo");
  addRamp(10500, 640, 5, "up", "rampa_cesped_derecha");
  addFloatingPlatform(10800, 320, 6, "suelo", true);
  addRamp(11200, 320, 5, "down", "rampa_cesped_izquierda");
  addSolidGround(11500, 13000, 640, "suelo");

  addFloatingPlatform(13000, 480, 4, "suelo", true);
  addBridge(13200, 480, 10);
  addFloatingPlatform(14000, 480, 4, "suelo", true);

  addFloatingPlatform(13100, 260, 5, "suelo", true);
  addBridge(13400, 260, 8);
  addFloatingPlatform(13900, 260, 5, "suelo", true);

  // Camino oculto 2
  addSolidGround(11900, 12100, 640, "suelo");
  for (let y = 576; y >= 320; y -= 64) {
    world.solids.push(makeTile(11900, y, "colision", false));
    world.solids.push(makeTile(12096, y, "colision", false));
  }
  for (let x = 11964; x <= 12096; x += 64) world.orbs.push(makeOrb(x, 500));
  world.pads.push(makePad(12000, 540));
  world.enemies.push(makeEnemy(11964, 500)); // enemigo dentro del pasadizo

  // Orbes
  for (let x = 9200; x <= 14800; x += 250) world.orbs.push(makeOrb(x, 608));
  for (let x = 13100; x <= 14800; x += 200) world.orbs.push(makeOrb(x, 448));
  for (let x = 13200; x <= 14800; x += 300) world.orbs.push(makeOrb(x, 228));
  world.pads.push(makePad(14800, 600), makePad(14800, 440), makePad(14800, 240));

  // ENEMIGOS SECCIÓN 3 (densidad alta: cada 300px en suelo)
  for (let x = 9200; x <= 14800; x += 300) {
    world.enemies.push(makeEnemy(x, 576));
  }
  // Enemigos en ruta media (y=480)
  for (let x = 13100; x <= 14800; x += 400) {
    world.enemies.push(makeEnemy(x, 416));
  }
  // Enemigos en ruta alta (y=260)
  for (let x = 13200; x <= 14800; x += 400) {
    world.enemies.push(makeEnemy(x, 196));
  }

  // ---------------------------------------------------------
  // SECCIÓN 4: CAÑÓN Y CUEVAS (15000 - 21000)
  // ---------------------------------------------------------
  addSolidGround(15000, 16500, 640, "suelo");
  addRamp(16500, 640, 6, "up", "rampa_cesped_derecha");
  addFloatingPlatform(17000, 256, 7, "suelo", true);
  addRamp(17400, 256, 6, "down", "rampa_cesped_izquierda");
  addSolidGround(17800, 19000, 640, "suelo");

  addRoof(18000, 19500, 512, "suelo");
  addSolidGround(18000, 19500, 768, "suelo");
  addRamp(17900, 640, 2, "down", "rampa_cesped_izquierda");
  addRamp(18100, 768, 2, "up", "rampa_cesped_derecha");

  addFloatingPlatform(19000, 320, 6, "suelo", true);
  addBridge(19200, 320, 8);
  addFloatingPlatform(19800, 320, 5, "suelo", true);

  addFloatingPlatform(19500, 480, 4, "suelo", true);
  addBridge(19700, 480, 6);
  addFloatingPlatform(20100, 480, 4, "suelo", true);

  addSolidGround(19500, 21000, 640, "suelo");

  // Orbes
  for (let x = 15200; x <= 20800; x += 300) world.orbs.push(makeOrb(x, 608));
  for (let x = 19100; x <= 21000; x += 250) world.orbs.push(makeOrb(x, 288));
  for (let x = 19600; x <= 21200; x += 250) world.orbs.push(makeOrb(x, 448));
  world.pads.push(makePad(20800, 600), makePad(20800, 400), makePad(20800, 200));

  // ENEMIGOS SECCIÓN 4 (muchos, especialmente en cueva)
  for (let x = 15200; x <= 20800; x += 350) {
    world.enemies.push(makeEnemy(x, 576));
  }
  // Cueva (suelo a 768)
  for (let x = 18100; x <= 19400; x += 250) {
    world.enemies.push(makeEnemy(x, 704));
  }
  // Ruta alta (y=320)
  for (let x = 19100; x <= 20800; x += 400) {
    world.enemies.push(makeEnemy(x, 256));
  }
  // Ruta media (y=480)
  for (let x = 19600; x <= 20800; x += 400) {
    world.enemies.push(makeEnemy(x, 416));
  }

  // ---------------------------------------------------------
  // SECCIÓN 5: RECTA FINAL (21000 - 25000)
  // ---------------------------------------------------------
  addSolidGround(21000, 23000, 640, "suelo");
  addSolidGround(23000, 24500, 640, "suelo");
  addFloatingPlatform(23200, 480, 8, "suelo", true);
  addFloatingPlatform(23400, 320, 8, "suelo", true);

  addRamp(24500, 640, 4, "up", "rampa_cesped_derecha");
  addRamp(24600, 480, 4, "up", "rampa_cesped_derecha");
  addRamp(24700, 320, 4, "down", "rampa_cesped_izquierda");
  addRamp(24800, 480, 4, "down", "rampa_cesped_izquierda");

  addSolidGround(24900, 25000, 640, "suelo");

  // Sprint final pads y orbes
  for (let x = 22000; x <= 24800; x += 200) {
    world.pads.push(makePad(x, 608));
    world.orbs.push(makeOrb(x, 608));
  }
  for (let x = 23200; x <= 24800; x += 300) world.orbs.push(makeOrb(x, 448));
  for (let x = 23400; x <= 24800; x += 300) world.orbs.push(makeOrb(x, 288));

  // ENEMIGOS RECTA FINAL (horda al final)
  for (let x = 21200; x <= 24800; x += 400) {
    world.enemies.push(makeEnemy(x, 576));
  }
  // Enemigos en plataformas altas
  for (let x = 23300; x <= 24400; x += 300) {
    world.enemies.push(makeEnemy(x, 416));
    world.enemies.push(makeEnemy(x, 256));
  }
  // Grupo final justo antes de la meta
  for (let i = 0; i < 5; i++) {
    world.enemies.push(makeEnemy(24800 + i * 64, 576));
  }

  // Meta final
  addFloatingPlatform(24800, 640, 5, "suelo", false);
  for (let i = 0; i < 25; i++) {
    world.orbs.push(makeOrb(24800 + (i % 5) * 64, 640 - (Math.floor(i / 5) * 64)));
  }

  // ---------------------------------------------------------
  // FIN
  // ---------------------------------------------------------
  world.orbCount = world.orbs.length;
  world.orbCollected = 0;

  player.x = 128;
  player.y = 640;
  player.vx = 0;
  player.vy = 0;
  player.health = player.maxHealth;
  player.invulnerable = 0;

  camera.x = 0;
  camera.y = 0;

  return world;
}