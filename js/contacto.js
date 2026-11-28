// Formulario de contacto: validación en el navegador (solo mejora la experiencia;
// el servidor que reciba los datos debe volver a validarlos) y estados de carga, éxito y error.

const MENSAJES = {
    'nombre': {
        valueMissing: 'Escribe tu nombre.',
        tooShort: 'El nombre debe tener al menos 2 caracteres.',
    },
    'correo': {
        valueMissing: 'Escribe tu correo electrónico.',
        typeMismatch: 'Revisa el correo: debe tener un formato como nombre@ejemplo.com.',
    },
    'tipo-negocio': {
        valueMissing: 'Elige qué tipo de negocio tienes.',
    },
    'mensaje': {
        valueMissing: 'Cuéntanos qué necesitas.',
        tooShort: 'Cuéntanos un poco más: el mensaje debe tener al menos 10 caracteres.',
    },
};

const TIEMPO_MAXIMO_MS = 15000;
const form = document.querySelector('#formulario-contacto');

// Permite que los botones de cada paquete precarguen la selección en el formulario.
if (form) {
    const paqueteSolicitado = new URLSearchParams(window.location.search).get('paquete');
    const selectorPaquete = form.elements.paquete;
    if (paqueteSolicitado && [...selectorPaquete.options].some((opcion) => opcion.value === paqueteSolicitado)) {
        selectorPaquete.value = paqueteSolicitado;
    }
}

if (form) {
    const estado = form.querySelector('.estado');
    const boton = form.querySelector('button[type="submit"]');
    const textoBoton = boton.textContent;
    const campos = [...form.querySelectorAll('input, select, textarea')].filter((c) => c.id in MENSAJES);

    const mostrarEstado = (tipo, texto) => {
        estado.dataset.tipo = tipo;
        estado.textContent = texto;
        estado.hidden = false;
        estado.focus();
    };

    const ocultarEstado = () => {
        estado.hidden = true;
        estado.textContent = '';
        delete estado.dataset.tipo;
    };

    const validarCampo = (campo) => {
        const error = document.getElementById(`${campo.id}-error`);
        if (campo.validity.valid) {
            campo.removeAttribute('aria-invalid');
            error.hidden = true;
            error.textContent = '';
            return true;
        }
        const tipo = ['valueMissing', 'tooShort', 'typeMismatch'].find((t) => campo.validity[t]);
        error.textContent = MENSAJES[campo.id][tipo] ?? 'Revisa este campo.';
        error.hidden = false;
        campo.setAttribute('aria-invalid', 'true');
        return false;
    };

    const cargando = (activo) => {
        boton.disabled = activo;
        boton.textContent = activo ? 'Enviando…' : textoBoton;
        form.toggleAttribute('aria-busy', activo);
    };

    campos.forEach((campo) => {
        campo.addEventListener('blur', () => validarCampo(campo));
        campo.addEventListener('input', () => {
            if (campo.hasAttribute('aria-invalid')) validarCampo(campo);
        });
    });

    form.addEventListener('submit', async (evento) => {
        evento.preventDefault();
        ocultarEstado();

        const invalidos = campos.filter((campo) => !validarCampo(campo));
        if (invalidos.length > 0) {
            invalidos[0].focus();
            return;
        }

        // Campo trampa: si lo rellena un robot, no se envía nada.
        if (form.elements.web.value !== '') {
            form.reset();
            return;
        }

        const endpoint = form.dataset.endpoint;
        if (!endpoint) {
            console.warn('Formulario de contacto sin configurar: falta data-endpoint.');
            mostrarEstado('error', 'No pudimos enviar tu mensaje en este momento. Inténtalo de nuevo más tarde.');
            return;
        }

        const datos = {
            nombre: form.elements.nombre.value.trim(),
            correo: form.elements.correo.value.trim(),
            tipo_negocio: form.elements.tipo_negocio.value,
            pais: form.elements.pais.value.trim(),
            paquete: form.elements.paquete.value,
            modalidad_hosting: form.elements.modalidad_hosting.value,
            mensaje: form.elements.mensaje.value.trim(),
        };

        const control = new AbortController();
        const temporizador = setTimeout(() => control.abort(), TIEMPO_MAXIMO_MS);
        cargando(true);

        try {
            const respuesta = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(datos),
                signal: control.signal,
            });
            if (!respuesta.ok) throw new Error(`Respuesta ${respuesta.status}`);
            form.reset();
            mostrarEstado('exito', 'Mensaje enviado. Gracias por escribirnos, te responderemos pronto.');
        } catch (error) {
            console.warn('No se pudo enviar el formulario:', error.message);
            mostrarEstado('error', 'No pudimos enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.');
        } finally {
            clearTimeout(temporizador);
            cargando(false);
        }
    });
}
