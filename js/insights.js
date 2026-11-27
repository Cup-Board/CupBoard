// Filtro de guías por tipo de negocio.
// Sin JavaScript, todas las guías quedan visibles y los botones no aparecen.

const filtros = document.querySelector('.filtros');
const guias = document.querySelectorAll('.guia');
const aviso = document.querySelector('#filtro-aviso');

if (filtros && guias.length > 0) {
    filtros.hidden = false;

    const aplicarFiltro = (tipo) => {
        let visibles = 0;

        guias.forEach((guia) => {
            const mostrar = tipo === 'todos' || guia.dataset.tipo === 'todos' || guia.dataset.tipo === tipo;
            guia.hidden = !mostrar;
            if (mostrar) visibles += 1;
        });

        filtros.querySelectorAll('button[data-filtro]').forEach((boton) => {
            boton.setAttribute('aria-pressed', String(boton.dataset.filtro === tipo));
        });

        if (aviso) {
            aviso.textContent = visibles === 1 ? 'Mostrando 1 guía.' : `Mostrando ${visibles} guías.`;
        }
    };

    filtros.addEventListener('click', (evento) => {
        const boton = evento.target.closest('button[data-filtro]');
        if (boton) aplicarFiltro(boton.dataset.filtro);
    });
}