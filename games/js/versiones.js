document.addEventListener('DOMContentLoaded', () => {
    // Elementos de Selección
    const selectPC = document.getElementById('select-pc');
    const btnPC = document.getElementById('btn-select-pc');
    const selectMobile = document.getElementById('select-mobile');
    const btnMobile = document.getElementById('btn-select-mobile');
    
    // Elementos del Modal/Ventana Emergente
    const modalJuego = document.getElementById('modal-juego');
    const btnCerrarModal = modalJuego.querySelector('.btn-cerrar');
    const tituloJuegoModal = modalJuego.querySelector('.titulo-juego');
    
    // Opciones de Lanzamiento
    const btnEnPagina = document.getElementById('btn-opcion-pagina');
    const btnEstaPestana = document.getElementById('btn-opcion-pestana');
    const btnEnOtraPestana = document.getElementById('btn-opcion-otra');
    
    // Contenedores del Layout
    const contenidoJugarNormal = document.getElementById('contenido-jugar-normal');
    const contenedorRetroWindow = document.getElementById('retro-window-juego');
    const iframeJuego = document.getElementById('iframe-juego');
    const btnCerrarRetro = document.getElementById('btn-cerrar-retro');
    const tituloRetro = document.getElementById('titulo-retro');

    let juegoSeleccionado = null;

    // Rutas relativas basadas en tus carpetas
    const rutasJuegos = {
        'pc-1.2': 'games/alpha-v0.0.0-b1.2/index.html',
        'pc-1.3': 'games/alpha-v0.0.0-b1.3/index.html',
        'mobile-1.3': 'games/alpha-v0.0.0-b1.3_mobile/index.html'
    };

    // Títulos dinámicos
    const nombresJuegos = {
        'pc-1.2': 'DANI WORLD PC - ALPHA V0.0.0 BUILD 1.2',
        'pc-1.3': 'DANI WORLD PC - ALPHA V0.0.0 BUILD 1.3',
        'mobile-1.3': 'DANI WORLD MOBILE - ALPHA V0.0.0 BUILD 1.3'
    };

    // Función para manejar el comportamiento lógico y visual de los selectores
    function manejarSelector(select, boton) {
        select.addEventListener('change', () => {
            if (select.value !== "") {
                // Si elige versión: quita gris, pone verde y habilita
                boton.classList.remove('gris');
                boton.classList.add('verde');
                boton.disabled = false;
            } else {
                // Inversa: si vuelve a "SELECCIONAR?", quita verde, pone gris y deshabilita
                boton.classList.remove('verde');
                boton.classList.add('gris');
                boton.disabled = true;
            }
        });

        boton.addEventListener('click', () => {
            juegoSeleccionado = select.value;
            tituloJuegoModal.textContent = nombresJuegos[juegoSeleccionado];
            modalJuego.style.display = 'flex'; // Abre la confirmación
        });
    }

    manejarSelector(selectPC, btnPC);
    manejarSelector(selectMobile, btnMobile);

    // Cerrar la ventana emergente de confirmación
    btnCerrarModal.addEventListener('click', () => {
        modalJuego.style.display = 'none';
    });

    // ACCIÓN: En esta pestaña
    btnEstaPestana.addEventListener('click', () => {
        // Dentro de cada botón de ejecución, justo después de comprobar que hay ruta válida:
if (juegoSeleccionado === 'pc-1.3') {
    localStorage.setItem('mision_pc13_completada', 'true');
    if(window.actualizarMisionesVisual) window.actualizarMisionesVisual();
}
if (juegoSeleccionado === 'mobile-1.3') {
    localStorage.setItem('mision_mobile13_completada', 'true');
    if(window.actualizarMisionesVisual) window.actualizarMisionesVisual();
}
        if (juegoSeleccionado && rutasJuegos[juegoSeleccionado]) {
            window.location.href = rutasJuegos[juegoSeleccionado];
        }
    });

    // ACCIÓN: En otra pestaña
    btnEnOtraPestana.addEventListener('click', () => {
        // Dentro de cada botón de ejecución, justo después de comprobar que hay ruta válida:
if (juegoSeleccionado === 'pc-1.3') {
    localStorage.setItem('mision_pc13_completada', 'true');
    if(window.actualizarMisionesVisual) window.actualizarMisionesVisual();
}
if (juegoSeleccionado === 'mobile-1.3') {
    localStorage.setItem('mision_mobile13_completada', 'true');
    if(window.actualizarMisionesVisual) window.actualizarMisionesVisual();
}
        if (juegoSeleccionado && rutasJuegos[juegoSeleccionado]) {
            window.open(rutasJuegos[juegoSeleccionado], '_blank');
        }
    });

    // ACCIÓN: En la página (Ventana integrada estilo Windows)
    btnEnPagina.addEventListener('click', () => {
        // Dentro de cada botón de ejecución, justo después de comprobar que hay ruta válida:
if (juegoSeleccionado === 'pc-1.3') {
    localStorage.setItem('mision_pc13_completada', 'true');
    if(window.actualizarMisionesVisual) window.actualizarMisionesVisual();
}
if (juegoSeleccionado === 'mobile-1.3') {
    localStorage.setItem('mision_mobile13_completada', 'true');
    if(window.actualizarMisionesVisual) window.actualizarMisionesVisual();
}
        if (juegoSeleccionado && rutasJuegos[juegoSeleccionado]) {
            modalJuego.style.display = 'none'; // Oculta el modal
            contenidoJugarNormal.style.display = 'none'; // Desaparece los selectores
            
            // Carga y muestra el juego en la ventana retro
            tituloRetro.textContent = nombresJuegos[juegoSeleccionado];
            iframeJuego.src = rutasJuegos[juegoSeleccionado];
            contenedorRetroWindow.style.display = 'flex';
        }
    });

    // Cerrar el juego integrado y volver al launcher normal
    btnCerrarRetro.addEventListener('click', () => {
        iframeJuego.src = ''; // Corta el juego para que deje de sonar/procesar
        contenedorRetroWindow.style.display = 'none';
        contenidoJugarNormal.style.display = 'flex'; // Regresa todo a la normalidad
    });
});