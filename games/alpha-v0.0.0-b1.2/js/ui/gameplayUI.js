function drawUI(ctx, canvas) {
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(18, 18, 220, 76);

  ctx.fillStyle = "#fff";
  ctx.font = "16px Arial";
  ctx.fillText("Dani World", 30, 42);
  ctx.fillText(`Vida: ${Math.round(player.health)}`, 30, 64);
  ctx.fillText(`Energía: ${Math.round(player.energy)}`, 30, 86);
  ctx.restore();
}
