// virtualControls.js - Sistema de controles táctiles unificados (Touch + Mouse) para Dani World Mobile

const keys = {};   // Para teclado físico
const vKeys = {};  // Para botones virtuales (Evita interferencias y limpia bugs)
let debugMode = false;

// Función global requerida por el motor de físicas (Busca en ambos diccionarios)
function isDown(...names) {
  return names.some((name) => keys[name.toLowerCase()] || vKeys[name.toLowerCase()]);
}

// 1. Configuración del D-PAD UNIFICADO
const dpad = {
  x: 0, y: 0,
  w: 130, h: 130,
  state: "center",
  images: {
    center: new Image(),
    left: new Image(),
    right: new Image(),
    up: new Image(),
    down: new Image()
  }
};

dpad.images.center.src = "./assets/ui/dpad_center.png";
dpad.images.left.src   = "./assets/ui/btn_arrow_left.png";
dpad.images.right.src  = "./assets/ui/btn_arrow_right.png";
dpad.images.up.src     = "./assets/ui/btn_arrow_up.png";
dpad.images.down.src   = "./assets/ui/btn_arrow_down.png";

// 2. Configuración de los botones de Acción
const actionButtons = {
  jump: {
    x: 0, y: 0, w: 75, h: 75, pressed: false,
    imgIdle: new Image(), imgActive: new Image()
  },
  attack: {
    x: 0, y: 0, w: 75, h: 75, pressed: false,
    imgIdle: new Image(), imgActive: new Image()
  }
};

actionButtons.jump.imgIdle.src   = "./assets/ui/btn_jump_idle.png";
actionButtons.jump.imgActive.src = "./assets/ui/btn_jump_active.png";
actionButtons.attack.imgIdle.src   = "./assets/ui/btn_attack_idle.png";
actionButtons.attack.imgActive.src = "./assets/ui/btn_attack_active.png";

// 3. Recalcular posiciones relativas a la resolución de la pantalla
function updateButtonPositions(canvasWidth, canvasHeight) {
  const margin = 25;

  dpad.x = margin;
  dpad.y = canvasHeight - dpad.h - margin - 15;

  actionButtons.attack.x = canvasWidth - (actionButtons.attack.w * 2) - margin - 15;
  actionButtons.attack.y = canvasHeight - actionButtons.attack.h - margin;

  actionButtons.jump.x = canvasWidth - actionButtons.jump.w - margin;
  actionButtons.jump.y = canvasHeight - actionButtons.jump.h - margin - 35;
}

// 4. Lógica de Entrada (Procesa coordenadas tanto de Dedos como de Mouse)
let activeInputs = [];
let isMouseDown = false;

function processInputs() {
  // Guardar el estado del ataque del fotograma anterior para detectar el "clic inicial"
  const wasAttackPressed = actionButtons.attack.pressed;

  // Reiniciar estados lógicos del ciclo actual
  dpad.state = "center";
  actionButtons.jump.pressed = false;
  actionButtons.attack.pressed = false;

  // Analizar cada punto de presión activo
  activeInputs.forEach(pos => {
    // A) Verificar colisión con Botón de Salto
    if (pos.x >= actionButtons.jump.x && pos.x <= actionButtons.jump.x + actionButtons.jump.w &&
        pos.y >= actionButtons.jump.y && pos.y <= actionButtons.jump.y + actionButtons.jump.h) {
      actionButtons.jump.pressed = true;
    }

    // B) Verificar colisión con Botón de Ataque
    if (pos.x >= actionButtons.attack.x && pos.x <= actionButtons.attack.x + actionButtons.attack.w &&
        pos.y >= actionButtons.attack.y && pos.y <= actionButtons.attack.y + actionButtons.attack.h) {
      actionButtons.attack.pressed = true;
    }

    // C) Verificar colisión con el área del D-PAD
    if (pos.x >= dpad.x && pos.x <= dpad.x + dpad.w &&
        pos.y >= dpad.y && pos.y <= dpad.y + dpad.h) {
      
      const centerX = dpad.x + dpad.w / 2;
      const centerY = dpad.y + dpad.h / 2;
      const dx = pos.x - centerX;
      const dy = pos.y - centerY;
      const deadzone = 20;

      if (Math.sqrt(dx * dx + dy * dy) > deadzone) {
        if (Math.abs(dx) > Math.abs(dy)) {
          dpad.state = dx > 0 ? "right" : "left";
        } else {
          dpad.state = dy > 0 ? "down" : "up";
        }
      }
    }
  });

  // ¡SOLUCIÓN AL ATAQUE!: Si el botón pasa de NO presionado a SÍ presionado, ejecuta el ataque de Dani
  if (actionButtons.attack.pressed && !wasAttackPressed) {
    if (typeof tryAttack === "function") {
      tryAttack();
    }
  }

  // Mapear los resultados a vKeys (Teclas virtuales independientes)
  vKeys["arrowleft"]  = (dpad.state === "left");
  vKeys["arrowright"] = (dpad.state === "right");
  vKeys["arrowup"]    = (dpad.state === "up");
  vKeys["arrowdown"]  = (dpad.state === "down");
  
  // ¡SOLUCIÓN AL SALTO!: Mapeamos directamente al caracter " " (espacio) requerido por physics.js
  vKeys[" "]          = actionButtons.jump.pressed; 
  vKeys["z"]          = actionButtons.attack.pressed;
}

// 5. CAPTURA DE EVENTOS TÁCTILES
function handleTouch(e) {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  activeInputs = [];

  for (let i = 0; i < e.touches.length; i++) {
    const t = e.touches[i];
    activeInputs.push({
      x: (t.clientX - rect.left) * (canvas.width / rect.width),
      y: (t.clientY - rect.top) * (canvas.height / rect.height)
    });
  }
  processInputs();
}

window.addEventListener("touchstart", handleTouch, { passive: false });
window.addEventListener("touchmove", handleTouch, { passive: false });
window.addEventListener("touchend", handleTouch, { passive: false });

// 6. CAPTURA DE EVENTOS DE MOUSE (Para pruebas en PC)
function handleMouse(e, pressed) {
  if (pressed !== undefined) isMouseDown = pressed;
  
  if (!isMouseDown) {
    activeInputs = [];
  } else {
    const rect = canvas.getBoundingClientRect();
    activeInputs = [{
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    }];
  }
  processInputs();
}

window.addEventListener("mousedown", (e) => handleMouse(e, true));
window.addEventListener("mousemove", (e) => { if (isMouseDown) handleMouse(e); });
window.addEventListener("mouseup", (e) => handleMouse(e, false));

// 7. COMPATIBILIDAD CON TECLADO FÍSICO (Híbrido)
window.addEventListener("keydown", (e) => {
  keys[e.key.toLowerCase()] = true;
  keys[e.code.toLowerCase()] = true;
  if (e.key === "F3") debugMode = !debugMode;
});
window.addEventListener("keyup", (e) => {
  keys[e.key.toLowerCase()] = false;
  keys[e.code.toLowerCase()] = false;
});

// 8. RENDERIZADO EN EL CANVAS
function drawVirtualControls(ctx) {
  ctx.save();
  ctx.globalAlpha = 0.85;

  const dpadImg = dpad.images[dpad.state] || dpad.images.center;
  ctx.drawImage(dpadImg, dpad.x, dpad.y, dpad.w, dpad.h);

  const attackImg = actionButtons.attack.pressed ? actionButtons.attack.imgActive : actionButtons.attack.imgIdle;
  ctx.drawImage(attackImg, actionButtons.attack.x, actionButtons.attack.y, actionButtons.attack.w, actionButtons.attack.h);

  const jumpImg = actionButtons.jump.pressed ? actionButtons.jump.imgActive : actionButtons.jump.imgIdle;
  ctx.drawImage(jumpImg, actionButtons.jump.x, actionButtons.jump.y, actionButtons.jump.w, actionButtons.jump.h);

  ctx.restore();
}