const world = {
  width: 3600,
  height: 1200,
  gravity: 0.55,
  platforms: []
};

function buildLevel1() {
  world.platforms = [
    { x: -200, y: 700, width: 4000, height: 80 },
    { x: 340, y: 600, width: 220, height: 28 },
    { x: 700, y: 540, width: 240, height: 28 },
    { x: 1100, y: 500, width: 220, height: 28 },
    { x: 1500, y: 580, width: 240, height: 28 },
    { x: 1900, y: 470, width: 200, height: 28 },
    { x: 2250, y: 620, width: 260, height: 28 },
    { x: 2650, y: 560, width: 220, height: 28 },
    { x: 3020, y: 500, width: 220, height: 28 }
  ];

  player.x = 140;
  player.y = 260;
  player.vx = 0;
  player.vy = 0;
  player.onGround = false;
  player.rolling = false;
  camera.x = 0;
  camera.y = 0;
}
