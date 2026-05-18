function updateAnimation(dt) {
  if (player.attacking) {
    setAnimation("attack", 0.08);
  } else if (!player.onGround) {
    setAnimation("jump", 0.10);
  } else if (player.rolling) {
    setAnimation("crouch", 0.08);
  } else if (player.crouching) {
    setAnimation("crouch", 0.10);
  } else if (player.upLooking) {
    setAnimation("lookup", 0.10);
  } else if (Math.abs(player.vx) > 6.3) {
    setAnimation("run", 0.08);
  } else if (Math.abs(player.vx) > 0.2) {
    setAnimation("walk", 0.10);
  } else {
    setAnimation("idle", 0.12);
  }

  player.frameTimer += dt;
  if (player.frameTimer >= player.frameSpeed) {
    player.frameTimer = 0;
    player.frame += 1;

    const total = getFrameCount(player.animation);
    if (player.frame >= total) {
      if (player.animation === "attack") {
        player.frame = total - 1;
      } else {
        player.frame = 0;
      }
    }
  }
}
