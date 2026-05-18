const keys = {};
let debugMode = false;

window.addEventListener("keydown", (e) => {
  keys[e.key.toLowerCase()] = true;
  keys[e.code.toLowerCase()] = true;
  // Bloquear scroll con flechas y espacio
  const blockScroll = ["arrowup", "arrowdown", "arrowleft", "arrowright", "space"];
  if (blockScroll.includes(e.code.toLowerCase())) e.preventDefault();
  
  // Alternar debug con F3
  if (e.key === "F3") {
    debugMode = !debugMode;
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