const camera = {
  x: 0,
  y: 0,
  smooth: 0.08,
  follow(target, canvas, world) {
    const targetX = target.x + target.width / 2 - canvas.width / 2;
    const targetY = target.y + target.height / 2 - canvas.height / 2;

    this.x += (targetX - this.x) * this.smooth;
    this.y += (targetY - this.y) * this.smooth;

    this.x = Math.max(0, Math.min(this.x, world.width - canvas.width));
    this.y = Math.max(0, Math.min(this.y, world.height - canvas.height));
  }
};
