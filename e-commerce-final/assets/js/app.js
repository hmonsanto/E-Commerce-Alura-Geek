import { valida, validaFormulario } from './validations.js';

// Cada campo se revisa al salir de él.
document.querySelectorAll('.input').forEach((input) => {
  input.addEventListener('blur', (e) => valida(e.target));
});

const formulario = document.querySelector('.formulario');

if (formulario) {
  formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validaFormulario(formulario)) {
      mostrarAviso('Revisa los campos marcados antes de enviar.', 'error');
      return;
    }

    // No hay backend: el sitio es estático. Se dice claramente en vez de
    // fingir que el mensaje sale a algún sitio.
    mostrarAviso('¡Gracias! Este formulario es una demostración y no envía datos.', 'ok');
    formulario.reset();
  });
}

function mostrarAviso(texto, tipo) {
  let aviso = document.getElementById('aviso-formulario');
  if (!aviso) {
    aviso = document.createElement('p');
    aviso.id = 'aviso-formulario';
    aviso.className = 'formulario__aviso';
    aviso.setAttribute('role', 'status');
    aviso.setAttribute('aria-live', 'polite');
    formulario.appendChild(aviso);
  }
  aviso.textContent = texto;
  aviso.dataset.tipo = tipo;
}
