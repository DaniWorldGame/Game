document.addEventListener('DOMContentLoaded', () => {
    // Selecciona todos los botones que tengan el atributo data-seccion (Menú lateral e iconos inferiores)
    const botonesMenu = document.querySelectorAll('[data-seccion]');
    const secciones = document.querySelectorAll('.seccion-contenido');

    botonesMenu.forEach(boton => {
        boton.addEventListener('click', () => {
            const targetSeccion = boton.getAttribute('data-seccion');
            const seccionObjetivo = document.getElementById(`sec-${targetSeccion}`);

            if (seccionObjetivo) {
                // 1. Ocultar todas las secciones primero
                secciones.forEach(sec => {
                    sec.style.display = 'none';
                });

                // 2. Control especial para Personajes: resetear la ficha si estaba abierta
                if (targetSeccion === 'personajes') {
                    const gridPersonajes = document.getElementById('lista-personajes-grid');
                    const fichaPersonaje = document.getElementById('ficha-personaje');
                    if (gridPersonajes) gridPersonajes.style.display = 'grid';
                    if (fichaPersonaje) fichaPersonaje.style.display = 'none';
                }

                // 3. Mostrar la sección seleccionada
                seccionObjetivo.style.display = 'block';

                // 4. Actualizar las clases visuales de "activo" en los botones
                botonesMenu.forEach(b => b.classList.remove('active', 'activo'));
                boton.classList.add('activo');

                // 5. --- DETECTOR DE MISIONES DINÁMICAS ---
                if (targetSeccion === 'creditos') {
                    localStorage.setItem('mision_creditos_completada', 'true');
                    if (window.actualizarMisionesVisual) window.actualizarMisionesVisual();
                }
                if (targetSeccion === 'siguenos') {
                    localStorage.setItem('mision_redes_completada', 'true');
                    if (window.actualizarMisionesVisual) window.actualizarMisionesVisual();
                }
                if (targetSeccion === 'controles') { // NUEVA CONDICIÓN
                    localStorage.setItem('mision_controles_completada', 'true');
                    if (window.actualizarMisionesVisual) window.actualizarMisionesVisual();
                }
            }
        });
    });
});