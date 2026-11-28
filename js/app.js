
/* =========================================
   CUPBOARD — APP
   Navegación y funciones globales
========================================= */

// Activar los estilos específicos de JavaScript
document.documentElement.classList.add('js');


/* =========================================
   1. MENÚ DE NAVEGACIÓN
========================================= */

const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

if (menu && nav) {

    // Mostrar el botón cuando JavaScript esté disponible
    menu.hidden = false;

    const escritorio = window.matchMedia('(min-width: 56em)');


    // Gestionar el estado del menú
    const actualizarMenu = (abierto) => {

        nav.classList.toggle('is-open', abierto);

        menu.setAttribute(
            'aria-expanded',
            String(abierto)
        );

        menu.setAttribute(
            'aria-label',
            abierto
                ? 'Cerrar menú de navegación'
                : 'Abrir menú de navegación'
        );

    };


    // Alternar menú
    menu.addEventListener('click', () => {

        const abierto =
            !nav.classList.contains('is-open');

        actualizarMenu(abierto);

    });


    // Cerrar al seleccionar un enlace
    nav.addEventListener('click', (evento) => {

        if (
            evento.target instanceof Element &&
            evento.target.closest('a')
        ) {
            actualizarMenu(false);
        }

    });


    // Cerrar mediante Escape
    document.addEventListener('keydown', (evento) => {

        if (
            evento.key === 'Escape' &&
            nav.classList.contains('is-open')
        ) {

            actualizarMenu(false);
            menu.focus();

        }

    });


    // Cerrar al cambiar a escritorio
    escritorio.addEventListener('change', (evento) => {

        if (evento.matches) {
            actualizarMenu(false);
        }

    });

}


/* =========================================
   2. AÑO AUTOMÁTICO DEL FOOTER
========================================= */

const anio = document.querySelector('#year');

if (anio) {
    anio.textContent = String(
        new Date().getFullYear()
    );
}
