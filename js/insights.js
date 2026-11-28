// Filtro de guías por tipo de negocio.
// Sin JavaScript, todas las guías quedan visibles y los botones no aparecen.

const filtros = document.querySelector('.filtros');
const guias = document.querySelectorAll('.guia');
const aviso = document.querySelector('#filtro-aviso');
const mensajeVacio = document.querySelector('#insights-empty');

if (filtros && guias.length > 0) {
    filtros.hidden = false;

    const aplicarFiltro = (tipo) => {
        let visibles = 0;

        guias.forEach((guia) => {
            const tipoGuia = guia.dataset.tipo;

            const mostrar =
                tipo === 'todos' ||
                tipoGuia === 'todos' ||
                tipoGuia === tipo;

            guia.hidden = !mostrar;

            if (mostrar) {
                visibles += 1;
            }
        });

        filtros.querySelectorAll('button[data-filtro]').forEach((boton) => {
            const activo = boton.dataset.filtro === tipo;
            boton.setAttribute('aria-pressed', String(activo));
        });

        if (aviso) {
            aviso.textContent = visibles === 1
                ? 'Mostrando 1 guía.'
                : `Mostrando ${visibles} guías.`;
        }

        if (mensajeVacio) {
            mensajeVacio.hidden = visibles !== 0;
        }
    };

    filtros.addEventListener('click', (evento) => {
        if (!(evento.target instanceof Element)) return;

        const boton = evento.target.closest('button[data-filtro]');

        if (boton && filtros.contains(boton)) {
            aplicarFiltro(boton.dataset.filtro);
        }
    });

    // Estado inicial: mostrar todas las guías.
    aplicarFiltro('todos');
}
