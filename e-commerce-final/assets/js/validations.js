/* Validación del formulario de contacto.
 *
 * Antes se lanzaba alert("Mensaje enviado") dentro de valida(), que corre en
 * el blur de cada campo: con solo salir del campo "Nombre" ya avisaba de que
 * el mensaje se había enviado, sin haberlo enviado. El aviso se ha movido al
 * envío del formulario.
 */

const MENSAJES = {
  nombre: {
    valueMissing: 'El campo nombre no puede estar vacío.',
    tooShort: 'El nombre es demasiado corto.',
  },
  mensaje: {
    valueMissing: 'El campo mensaje no puede estar vacío.',
    tooShort: 'El mensaje debe tener entre 10 y 120 caracteres.',
  },
  email: {
    valueMissing: 'El campo correo no puede estar vacío.',
    typeMismatch: 'Escribe un correo válido.',
  },
};

const TIPOS_DE_ERROR = ['valueMissing', 'typeMismatch', 'patternMismatch', 'tooShort', 'tooLong'];

export function valida(input) {
  const tipo = input.dataset.tipo;
  const contenedor = input.parentElement;
  const hueco = contenedor.querySelector('.input-message-error');

  if (input.validity.valid) {
    contenedor.classList.remove('input-container--invalid');
    if (hueco) hueco.textContent = '';
    return true;
  }

  contenedor.classList.add('input-container--invalid');
  if (hueco) hueco.textContent = mensajeDeError(tipo, input);
  return false;
}

function mensajeDeError(tipo, input) {
  const porTipo = MENSAJES[tipo] || {};
  for (const error of TIPOS_DE_ERROR) {
    if (input.validity[error] && porTipo[error]) return porTipo[error];
  }
  return 'Revisa este campo.';
}

/** Valida todos los campos de un formulario y devuelve si está listo. */
export function validaFormulario(formulario) {
  const campos = [...formulario.querySelectorAll('.input')];
  // Se validan todos (no se corta en el primero) para que se vean todos los
  // errores a la vez y no haya que enviar una vez por cada fallo.
  return campos.map(valida).every(Boolean);
}
