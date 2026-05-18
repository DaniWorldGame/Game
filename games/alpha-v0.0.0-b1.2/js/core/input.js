const keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.key.toLowerCase()] = true;
  keys[e.code.toLowerCase()] = true;

  const blockScroll = ["arrowup", "arrowdown", "arrowleft", "arrowright", "space"];
  if (blockScroll.includes(e.code.toLowerCase())) {
    e.preventDefault();
  }
});

window.addEventListener("keyup", (e) => {
  keys[e.key.toLowerCase()] = false;
  keys[e.code.toLowerCase()] = false;
});

function isDown(...names) {
  return names.some((name) => keys[name.toLowerCase()]);
}