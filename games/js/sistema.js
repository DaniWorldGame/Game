document.addEventListener('DOMContentLoaded', () => {
    // ---- ESTADOS DE LA MEMORIA LOCAL ----
    let orbes = parseInt(localStorage.getItem('user_orbes')) || 0;
    let nombreUsuario = localStorage.getItem('user_name') || "USUARIO";
    let fotoPerfil = localStorage.getItem('user_avatar') || "assets/iconos/usuario.png";
    let temasComprados = JSON.parse(localStorage.getItem('user_themes')) || [];
    let transparenciaActiva = localStorage.getItem('cfg_transparencia') !== 'false';

    const txtSidebarUser = document.querySelector('.usuario-seccion span');
    const imgSidebarAvatar = document.querySelector('.avatar-placeholder');
    const txtTiendaSaldo = document.getElementById('tienda-orbes-saldo');
    const checkTransparencia = document.getElementById('cfg-toggle-transparencia');

    const DEF_C1 = "#ffcc00", DEF_C2 = "#ffcc00", DEF_C3 = "#b0b0b0", DEF_C4 = "#000000";

    const presetsTemas = {
        'tema-cyber': { nombre: "Cyberpunk 2077", c1: "#0a0a0c", c2: "#fcee0a", c3: "#1e1e24", c4: "#00f0ff" },
        'tema-retro': { nombre: "Hacker Matrix", c1: "#000000", c2: "#00ff00", c3: "#0a190a", c4: "#33ff33" },
        'tema-minecraft': { nombre: "Crafting Pixel", c1: "#5c8e32", c2: "#866043", c3: "#4a3b2c", c4: "#ffffff" },
        'tema-vapor': { nombre: "Neon Vaporwave", c1: "#ff71ce", c2: "#01cdfe", c3: "#b967ff", c4: "#fffb96" }
    };

    function init() {
        checkTransparencia.checked = transparenciaActiva;
        txtSidebarUser.textContent = nombreUsuario.toUpperCase();
        document.getElementById('cfg-username').value = nombreUsuario;
        if(fotoPerfil) imgSidebarAvatar.style.backgroundImage = `url(${fotoPerfil})`;
        txtTiendaSaldo.textContent = orbes;

        refrescarPaletaCompleta();
        actualizarMisionesVisual();
        renderizarTemasComprados();
        verificarBotonesTienda();
    }

    function aplicarColor(variable, valorHex, pickerId) {
        let valorFinal = valorHex;
        if (variable === '--color-carteles' && transparenciaActiva && valorHex.startsWith('#')) {
            if (valorHex.length === 7) valorFinal = valorHex + "DD";
        }
        document.documentElement.style.setProperty(variable, valorFinal);
        if(pickerId) document.getElementById(pickerId).value = valorHex.substring(0, 7);
    }

    function refrescarPaletaCompleta() {
        aplicarColor('--color-sidebar', localStorage.getItem('custom_c1') || DEF_C1, 'picker-color1');
        aplicarColor('--color-botones', localStorage.getItem('custom_c2') || DEF_C2, 'picker-color2');
        aplicarColor('--color-carteles', localStorage.getItem('custom_c3') || DEF_C3, 'picker-color3');
        aplicarColor('--color-texto', localStorage.getItem('custom_c4') || DEF_C4, 'picker-color4');
        if(localStorage.getItem('custom_fondo')) document.body.style.backgroundImage = `url(${localStorage.getItem('custom_fondo')})`;
    }

    // ---- TRIGGER: CAMBIAR TRANSPARENCIA ----
    checkTransparencia.addEventListener('change', (e) => {
        transparenciaActiva = e.target.checked;
        localStorage.setItem('cfg_transparencia', transparenciaActiva);
        
        // Misión de transparencia completada
        localStorage.setItem('mision_toggle_transparencia_completada', 'true');
        
        refrescarPaletaCompleta();
        actualizarMisionesVisual();
    });

    // ---- TRIGGER: CAMBIAR COLOR MANUALMENTE ----
    function enlazarPicker(pickerId, cssVar, storageKey) {
        document.getElementById(pickerId).addEventListener('input', (e) => {
            const rawHex = e.target.value;
            localStorage.setItem(storageKey, rawHex);
            aplicarColor(cssVar, rawHex);
            
            // Misión de cambiar color completada
            localStorage.setItem('mision_cambiar_color_completada', 'true');
            actualizarMisionesVisual();
        });
    }
    enlazarPicker('picker-color1', '--color-sidebar', 'custom_c1');
    enlazarPicker('picker-color2', '--color-botones', 'custom_c2');
    enlazarPicker('picker-color3', '--color-carteles', 'custom_c3');
    enlazarPicker('picker-color4', '--color-texto', 'custom_c4');

    document.getElementById('btn-tema-defecto').addEventListener('click', () => {
        localStorage.removeItem('custom_c1'); localStorage.removeItem('custom_c2');
        localStorage.removeItem('custom_c3'); localStorage.removeItem('custom_c4');
        localStorage.removeItem('custom_fondo'); document.body.style.backgroundImage = ""; 
        refrescarPaletaCompleta();
    });

    // ---- SISTEMA CENTRAL DE MISIONES (CONECTA LAS 8 MISIONES) ----
    window.actualizarMisionesVisual = function() {
        conectarMision('mision_pc13_completada', 'mision_pc13_reclamada', 'btn-reclamar-m1', 200);
        conectarMision('mision_mobile13_completada', 'mision_mobile13_reclamada', 'btn-reclamar-m2', 120);
        conectarMision('mision_creditos_completada', 'mision_creditos_reclamada', 'btn-reclamar-m3', 60);
        conectarMision('mision_redes_completada', 'mision_redes_reclamada', 'btn-reclamar-m4', 70);
        conectarMision('mision_ver_personaje_completada', 'mision_ver_personaje_reclamada', 'btn-reclamar-m5', 100);
        conectarMision('mision_controles_completada', 'mision_controles_reclamada', 'btn-reclamar-m6', 70);
        conectarMision('mision_cambiar_color_completada', 'mision_cambiar_color_reclamada', 'btn-reclamar-m7', 80);
        conectarMision('mision_toggle_transparencia_completada', 'mision_toggle_transparencia_reclamada', 'btn-reclamar-m8', 100);
    };

    function conectarMision(keyHecha, keyReclamada, btnId, recompensa) {
        const btn = document.getElementById(btnId);
        if(!btn) return;
        const hecha = localStorage.getItem(keyHecha) === 'true';
        const reclamada = localStorage.getItem(keyReclamada) === 'true';

        if (reclamada) {
            btn.textContent = "COMPLETADA ✔";
            btn.className = "btn-mision-status completada";
            btn.disabled = true;
        } else if (hecha) {
            btn.textContent = "RECLAMAR";
            btn.className = "btn-mision-status reclamar anim-brillo";
            btn.disabled = false;
            btn.onclick = () => {
                orbes += recompensa;
                localStorage.setItem('user_orbes', orbes);
                localStorage.setItem(keyReclamada, 'true');
                txtTiendaSaldo.textContent = orbes;
                actualizarMisionesVisual();
                verificarBotonesTienda();
            };
        } else {
            btn.textContent = "PENDIENTE";
            btn.className = "btn-mision-status pendiente";
            btn.disabled = true;
        }
    }

    // ---- MICROSOFT STORE ----
    function verificarBotonesTienda() {
        document.querySelectorAll('.btn-comprar-tema').forEach(btn => {
            const idTema = btn.getAttribute('data-tema-id');
            const precio = parseInt(btn.getAttribute('data-precio'));

            if (temasComprados.includes(idTema)) {
                btn.textContent = "ADQUIRIDO";
                btn.className = "btn-comprar-tema adquirido";
                btn.disabled = true;
            } else if (orbes >= precio) {
                btn.textContent = "COMPRAR";
                btn.className = "btn-comprar-tema disponible";
                btn.disabled = false;
            } else {
                btn.textContent = "INSUFICIENTE";
                btn.className = "btn-comprar-tema bloqueado";
                btn.disabled = true;
            }
        });
    }

    document.querySelectorAll('.btn-comprar-tema').forEach(btn => {
        btn.addEventListener('click', () => {
            const idTema = btn.getAttribute('data-tema-id');
            const precio = parseInt(btn.getAttribute('data-precio'));

            if (orbes >= precio && !temasComprados.includes(idTema)) {
                orbes -= precio;
                temasComprados.push(idTema);
                localStorage.setItem('user_orbes', orbes);
                localStorage.setItem('user_themes', JSON.stringify(temasComprados));
                txtTiendaSaldo.textContent = orbes;
                verificarBotonesTienda();
                renderizarTemasComprados();
            }
        });
    });

    function renderizarTemasComprados() {
        const contenedor = document.getElementById('lista-temas-propio');
        contenedor.innerHTML = "";

        if (temasComprados.length === 0) {
            contenedor.innerHTML = `<p class="texto-vacio" style="font-family:sans-serif; font-size:12px;">No has comprado temas extras todavía.</p>`;
            return;
        }

        temasComprados.forEach(id => {
            const t = presetsTemas[id];
            if(t) {
                const item = document.createElement('div');
                item.className = "item-tema-unlocked";
                item.innerHTML = `
                    <span>Tema: <strong>${t.nombre}</strong></span>
                    <button class="btn-jugar btn-equipar" data-tema="${id}">EQUIPAR</button>
                `;
                contenedor.appendChild(item);
            }
        });

        document.querySelectorAll('.btn-equipar').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-tema');
                const t = presetsTemas[id];
                if(t) {
                    localStorage.setItem('custom_c1', t.c1);
                    localStorage.setItem('custom_c2', t.c2);
                    localStorage.setItem('custom_c3', t.c3);
                    localStorage.setItem('custom_c4', t.c4);
                    refrescarPaletaCompleta();
                }
            });
        });
    }

    // ---- CONTROL DE CUENTA ----
    document.getElementById('cfg-username').addEventListener('input', (e) => {
        let val = e.target.value || "USUARIO";
        txtSidebarUser.textContent = val.toUpperCase();
        localStorage.setItem('user_name', val);
    });

    document.getElementById('cfg-avatar-input').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                imgSidebarAvatar.style.backgroundImage = `url(${ev.target.result})`;
                localStorage.setItem('user_avatar', ev.target.result);
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('btn-aplicar-fondo').addEventListener('click', () => {
        let url = document.getElementById('cfg-fondo-url').value;
        if(url) {
            document.body.style.backgroundImage = `url(${url})`;
            localStorage.setItem('custom_fondo', url);
        }
    });

// ==========================================
    // FASE 5: MOTOR DE AUTENTICACIÓN (GOOGLE & MICROSOFT)
    // ==========================================
    const btnGoogle = document.getElementById('btn-login-google');
    const btnMicrosoft = document.getElementById('btn-login-microsoft');
    const txtAuthStatus = document.getElementById('auth-status-txt');

    // Base de datos de perfiles simulados (Simula la respuesta del servidor OAuth)
    const cuentasOAuth = {
        google: {
            nombre: "Dani Developer",
            avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=DaniDev" // Generador de avatars técnicos modernos
        },
        microsoft: {
            nombre: "MasterChief_99",
            avatar: "https://api.dicebear.com/7.x/identicon/svg?seed=XboxLive" // Estilo gamer/pixelado
        }
    };

    function ejecutarLogin(proveedor) {
        console.log(`Iniciando pasarela de autenticación con: ${proveedor.toUpperCase()}`);
        
        // Simular ventana emergente de carga segura de Google/Microsoft
        let ancho = 500, alto = 600;
        let izquierda = (screen.width / 2) - (ancho / 2);
        let arriba = (screen.height / 2) - (alto / 2);
        
        // Abrimos una ventana temporal simulando el login seguro
        let loginWindow = window.open("", "AuthPopup", `width=${ancho},height=${alto},top=${arriba},left=${izquierda}`);
        
        loginWindow.document.body.innerHTML = `
            <div style="font-family:sans-serif; text-align:center; padding:40px; background:#111; color:#fff; height:100vh; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                <h2 style="color:#ffcc00;">CONECTANDO CON ${proveedor.toUpperCase()}...</h2>
                <p style="color:#aaa;">Verificando credenciales y permisos del perfil...</p>
                <div style="border: 4px solid #f3f3f3; border-top: 4px solid #ffcc00; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; margin: 20px 0;"></div>
                <p style="font-size:12px; color:#666;">No cierres esta ventana.</p>
                <style>@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }</style>
            </div>
        `;

        // Tras 1.8 segundos, el servidor "responde", cierra la ventana y actualiza los datos
        setTimeout(() => {
            loginWindow.close();

            const datosCuenta = cuentasOAuth[proveedor];

            // 1. Guardar de inmediato en LocalStorage
            localStorage.setItem('user_name', datosCuenta.nombre);
            localStorage.setItem('user_avatar', datosCuenta.avatar);

            // 2. Sincronizar las variables del entorno del script
            nombreUsuario = datosCuenta.nombre;
            fotoPerfil = datosCuenta.avatar;

            // 3. Forzar actualización inmediata en la interfaz visual (Sidebar y Configuración)
            if (txtSidebarUser) txtSidebarUser.textContent = nombreUsuario.toUpperCase();
            if (imgSidebarAvatar) imgSidebarAvatar.style.backgroundImage = `url(${fotoPerfil})`;
            
            const inputUsername = document.getElementById('cfg-username');
            if (inputUsername) inputUsername.value = nombreUsuario;

            // 4. Mostrar aviso de éxito temporal
            if (txtAuthStatus) {
                txtAuthStatus.textContent = `✔ Conectado exitosamente vía ${proveedor.toUpperCase()}`;
                txtAuthStatus.style.display = 'block';
            }

            console.log(`Sesión iniciada con éxito. Usuario activo: ${nombreUsuario}`);
        }, 1800);
    }

    // Enlazar los disparadores de los botones
    if (btnGoogle) {
        btnGoogle.addEventListener('click', () => ejecutarLogin('google'));
    }
    if (btnMicrosoft) {
        btnMicrosoft.addEventListener('click', () => ejecutarLogin('microsoft'));
    }

    init();
});