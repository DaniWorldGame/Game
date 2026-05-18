function drawUI(ctx, canvas) {
  ctx.save();

  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.fillRect(18, 18, 270, 92);

  ctx.fillStyle = "#ffffff";
  ctx.font = "16px Arial";
  ctx.fillText("DANI WORLD", 30, 42);
  ctx.fillText(`Energía: ${Math.round(player.energy)} / ${Math.round(player.maxEnergy)}`, 30, 64);
  ctx.fillText(`Orbes: ${world.orbCollected} / ${world.orbCount}`, 30, 86);

  ctx.restore();
}