// Marca el documento como "con JavaScript" para que el CSS pueda plegar el menú móvil.
// Sin JavaScript, la navegación sigue visible y usable.
document.documentElement.classList.add('js');

const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

if (menu && nav) {
    // El botón viene oculto en el HTML; solo se muestra si este script funciona.
    menu.hidden = false;

    const escritorio = window.matchMedia('(min-width: 56em)');

    const cerrarMenu = () => {
        nav.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
    };

    menu.addEventListener('click', () => {
        const abierto = nav.classList.toggle('is-open');
        menu.setAttribute('aria-expanded', String(abierto));
    });

    // Cierra el menú al elegir un enlace
    nav.addEventListener('click', (evento) => {
        if (evento.target.closest('a')) cerrarMenu();
    });

    // Cierra con Escape y devuelve el foco al botón
    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && nav.classList.contains('is-open')) {
            cerrarMenu();
            menu.focus();
        }
    });

    // Al pasar a pantalla ancha, el menú deja de ser desplegable
    escritorio.addEventListener('change', (evento) => {
        if (evento.matches) cerrarMenu();
    });
}

// Año del pie de página
const anio = document.querySelector('#year');
if (anio) anio.textContent = String(new Date().getFullYear());