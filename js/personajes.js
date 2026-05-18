document.addEventListener('DOMContentLoaded', () => {
    
    // 1. BASE DE DATOS DE EXPEDIENTES COMPLETA (Dani, Edgar, Jexsus y Samago)
    const dbPersonajes = {
        'dani': {
            nombre: "DANI",
            edad: "21 Millones de años / 19 años",
            imagen: "assets/personajes/dani.png",
            historia: "Dani es una parte de un Dios llamado D, este aterrizó en la tierra creciendo para luego tener una guerra con su otra parte Dani.Exe, el destino de Dani será derrotarlo y darle paz al universo.",
            pasivas: [
                "<strong>Amplificador:</strong> Al transformarse, +10% a sus estadísticas.",
                "<strong>Electricidad Estática:</strong> 30% de probabilidad de aturdir 1s al recibir golpe (CD 5s).",
                "<strong>🔴 Pasiva fija - Culpa:</strong> Si queda solo, -10% ataque y defensa (se quita al reunirse)."
            ],
            habilidades: [
                "<strong>1. Puño Trueno:</strong> Golpe con impulso (15–18 daño + stun corto)",
                "<strong>2. Esfera Trueno:</strong> Proyectil cargado (20 daño + stun leve)",
                "<strong>3. Electro-Carga:</strong> Dash potente (hasta 30 daño + stun corto)"
            ]
        },
        'edgar': {
            nombre: "EDGAR",
            edad: "19 Años",
            imagen: "assets/personajes/edgar.png",
            historia: "Edgar nació sin pelo ni boca; a pesar de no tenerla puede hablar. Eso hizo que recibiera bullying y se juntara en el club de fracasados para luego unirse a Dani y ser salvadores del universo.",
            pasivas: [
                "<strong>Desesperación:</strong> Menos del 30% de vida → +15% daño y velocidad.",
                "<strong>Alerta:</strong> Detecta enemigos cercanos brevemente (Cooldown interno).",
                "<strong>🔴 Pasiva fija - Curativa:</strong> Al bajar de 10% de vida → cura un 20% automáticamente (CD 25s)."
            ],
            habilidades: [
                "<strong>1. Ultra Puño:</strong> Golpe fuerte con empuje (25–35 daño, se auto-stunea brevemente)",
                "<strong>2. Bufanda Cortante:</strong> Combo de golpes fluidos (30–35 daño total)",
                "<strong>3. Puños de Fuego:</strong> Golpe cargado ígneo (20 daño + efecto de quemadura)"
            ]
        },
        'jexsus': {
            nombre: "JEXSUS",
            edad: "20 Años",
            imagen: "assets/personajes/jexsus.png",
            historia: "Jexsus viene de otro planeta. La invasión de Dani.Exe lo obligó a escapar a la Tierra por un portal abandonando a su amigo William. Al llegar se unió al club de fracasados, siendo ahora un amigo fiel de Dani.",
            pasivas: [
                "<strong>Balas perforantes:</strong> El último cartucho hace +10% de daño y atraviesa enemigos aplicando sangrado.",
                "<strong>Llamas Cortantes:</strong> 30% de probabilidad de quemar al enemigo (el portador también recibe una leve quemadura).",
                "<strong>🔴 Pasiva fija - Municiones:</strong> Cuenta con 60 balas con un sistema de recarga automática y lenta."
            ],
            habilidades: [
                "<span style='color:var(--color-botones); display:block; margin: 4px 0;'>⚔️ MODO KATANA</span>",
                "<strong>1. Katanazo:</strong> Ataque cercano (15 daño, reduce su Cooldown si acierta el golpe)",
                "<strong>2. Katana Ígnea:</strong> Lanzamiento de arma (20–25 daño + posible estado de quemadura)",
                "<span style='color:var(--color-botones); display:block; margin: 4px 0;'>💥 MODO PISTOLA</span>",
                "<strong>1. TriShot:</strong> Ráfaga de 3 disparos (15 daño total + efecto de veneno leve)",
                "<strong>2. Metralleta:</strong> Fuego continuo (20–25 daño + ralentiza la velocidad del objetivo)",
                "<strong>3. Cambio:</strong> Habilidad táctica que alterna dinámicamente entre Katana y Pistola"
            ]
        },
        'samago': {
            nombre: "SAMAGO",
            edad: "19 Años",
            imagen: "assets/personajes/samago.png",
            historia: "Creció bajo la tutela de un entrenador de fútbol. Tras su fallecimiento, Samago fue aliado de Yoinetor para sus planes malvados, cuando Dani y sus amigos lo derrotan Samago se une a Dani, aunque sigue con el sueño de ganar un mundial.",
            pasivas: [
                "<strong>Tanque:</strong> Obtiene un +15% de defensa mientras se encuentre en movimiento conduciendo el balón.",
                "<strong>Balón Regresivo:</strong> El esférico regresa automáticamente a los pies del personaje tras un lapso de 6 segundos.",
                "<strong>🔴 Pasiva fija - Fuerza de Messi:</strong> Los impactos rellenan un medidor especial. Al 50% otorga +10% de daño. Al 100% otorga +20% de daño y aplica ralentización."
            ],
            habilidades: [
                "<strong>1. Balonazos del Infierno:</strong> Ráfaga consecutiva de disparos potentes (32 daño total acompañado de ralentización)",
                "<strong>2. Tiro al Arco:</strong> Disparo directo cargado (10–12 daño + aturdimiento corto, el usuario pierde la posesión del balón)",
                "<strong>3. ¡PENAL!:</strong> Impacto definitivo a portería (30–35 daño + ralentización severa, consume el 100% del medidor de Fuerza)"
            ]
        }
    };

    // 2. ELEMENTOS DE CONTROL DEL HTML
    const tarjetas = document.querySelectorAll('.tarjeta-personaje');
    const gridPersonajes = document.getElementById('lista-personajes-grid');
    const fichaPersonaje = document.getElementById('ficha-personaje');
    
    const txtNombre = document.getElementById('ficha-nombre');
    const txtEdad = document.getElementById('ficha-edad');
    const txtHistoria = document.getElementById('ficha-historia');
    const ulPasivas = document.getElementById('ficha-pasivas');
    const ulHabilidades = document.getElementById('ficha-habilidades');
    const imgPersonaje = document.getElementById('ficha-imagen');
    const btnVolver = document.getElementById('btn-volver-personajes');

    // 3. EVENTO PARA LEER LA TARJETA E INYECTAR DATOS
    if (tarjetas.length > 0 && gridPersonajes && fichaPersonaje) {
        tarjetas.forEach(tarjeta => {
            tarjeta.addEventListener('click', () => {
                const id = tarjeta.getAttribute('data-id');
                const personaje = dbPersonajes[id];

                if (personaje) {
                    console.log(`Cargando ficha RPG de: ${id}`);

                    // Marcar misión como completada
                    localStorage.setItem('mision_ver_personaje_completada', 'true');
                    if (window.actualizarMisionesVisual) window.actualizarMisionesVisual();

                    // Inyección de textos principales
                    if (txtNombre) txtNombre.textContent = personaje.nombre;
                    if (txtEdad) txtEdad.textContent = personaje.edad;
                    if (txtHistoria) txtHistoria.textContent = personaje.historia;
                    if (imgPersonaje) imgPersonaje.src = personaje.imagen;

                    // Renderizado de Pasivas
                    if (ulPasivas) {
                        ulPasivas.innerHTML = personaje.pasivas.map(p => `<li style="margin-bottom:6px;">${p}</li>`).join('');
                    }

                    // Renderizado de Habilidades
                    if (ulHabilidades) {
                        ulHabilidades.innerHTML = personaje.habilidades.map(h => `<li style="margin-bottom:6px;">${h}</li>`).join('');
                    }

                    // Intercambiar visibilidad de paneles
                    gridPersonajes.style.setProperty('display', 'none', 'important');
                    fichaPersonaje.style.setProperty('display', 'block', 'important');
                }
            });
        });
    }

    // 4. LÓGICA DE CIERRE (REGRESAR AL GRID)
    if (btnVolver && gridPersonajes && fichaPersonaje) {
        btnVolver.addEventListener('click', (e) => {
            e.preventDefault();
            gridPersonajes.style.setProperty('setProperty', 'grid'); // Normalizar comportamiento
            gridPersonajes.style.setProperty('display', 'grid', 'important');
            fichaPersonaje.style.setProperty('display', 'none', 'important');
        });
    }
});