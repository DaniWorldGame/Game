const FRAME_W = 64;
const FRAME_H = 64;

const spritePaths = {
  idle: "./assets/sprites/player/idle.png",
  walk: "./assets/sprites/player/walk.png",
  run: "./assets/sprites/player/run.png",
  lookup: "./assets/sprites/player/lookup.png",
  crouch: "./assets/sprites/player/crouch.png",
  jump: "./assets/sprites/player/jump.png",
  attack: "./assets/sprites/player/attack.png"
};

const spriteFrames = {
  idle: 4,
  walk: 6,
  run: 4,
  lookup: 3,
  crouch: 5,
  jump: 5,
  attack: 4
};

const spriteImages = {};
for (const key in spritePaths) {
  const img = new Image();
  img.src = spritePaths[key];
  spriteImages[key] = img;
}

const player = {
  x: 140,
  y: 240,
  width: 64,
  height: 64,
  vx: 0,
  vy: 0,
  facing: 1,
  onGround: false,
  crouching: false,
  upLooking: false,
  rolling: false,
  attacking: false,
  animation: "idle",
  frame: 0,
  frameTimer: 0,
  frameSpeed: 0.1,
  maxHealth: 100,
  health: 100,
  maxEnergy: 100,
  energy: 100,
  acceleration: 0.22,
  maxSpeed: 8.5,
  runSpeed: 11.2,
  friction: 0.92,
  deceleration: 0.12,
  jumpPower: 11.4,
  gravity: 0.55,
  rollFriction: 0.975,
  invulnerable: 0
};

function setAnimation(name, speed = 0.1) {
  if (player.animation !== name) {
    player.animation = name;
    player.frame = 0;
    player.frameTimer = 0;
  }
  player.frameSpeed = speed;
}

function getFrameCount(name) {
  return spriteFrames[name] || 1;
}

function imageReady(img) {
  return img && img.complete && img.naturalWidth > 0;
}

function drawSprite(ctx, name, frame, x, y, w, h, flipX = false) {
  const img = spriteImages[name];
  ctx.save();

  if (flipX) {
    ctx.translate(x + w, y);
    ctx.scale(-1, 1);
    x = 0;
    y = 0;
  }

  if (imageReady(img)) {
    const total = getFrameCount(name);
    const safeFrame = Math.max(0, Math.min(frame, total - 1));
    const sx = safeFrame * FRAME_W;
    ctx.drawImage(img, sx, 0, FRAME_W, FRAME_H, x, y, w, h);
  } else {
    ctx.fillStyle = name === "attack" ? "#ff8c8c" : "#77a7ff";
    ctx.fillRect(x, y, w, h);
  }

  ctx.restore();
}
