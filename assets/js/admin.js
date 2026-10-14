/* Panel de productos: alta, edición y borrado sobre el catálogo guardado.
 * Antes el formulario no hacía nada: se rellenaba y no pasaba nada. */

import { leer, anadir, actualizar, eliminar, restaurar, precio, CATEGORIAS } from './catalogo.js';

const escapar = (t) => String(t).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

const ruta = (r) => (r.startsWith('http') ? r : `../../${r}`);

const formulario = document.querySelector('.resgistro__formulario');
const lista      = document.getElementById('lista-productos');
const aviso      = document.getElementById('aviso-admin');
const campoId    = document.getElementById('producto-id');

let editando = null;

function mostrar(texto, tipo) {
  if (!aviso) return;
  aviso.textContent = texto;
  aviso.dataset.tipo = tipo || '';
}

function pintarLista() {
  if (!lista) return;
  const productos = leer();

  lista.innerHTML = productos.map((p) => `
    <li class="admin__fila">
      <img class="admin__miniatura" src="${ruta(p.imagen)}" alt="" loading="lazy">
      <div class="admin__datos">
        <strong>${escapar(p.nombre)}</strong>
        <span>${precio(p.precio)} · ${escapar(p.categoria)}</span>
      </div>
      <div class="admin__acciones">
        <button type="button" class="admin__btn" data-editar="${p.id}">Editar</button>
        <button type="button" class="admin__btn admin__btn--borrar" data-borrar="${p.id}">Borrar</button>
      </div>
    </li>`).join('');

  const cuenta = document.getElementById('admin-cuenta');
  if (cuenta) cuenta.textContent = String(productos.length);
}

if (formulario) {
  formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const precioTexto = document.getElementById('precio').value.trim().replace(',', '.');
    const descripcion = document.getElementById('descripcion')?.value.trim() || '';
    const categoria = document.getElementById('categoria')?.value || 'diversos';
    const imagen = document.getElementById('imagen')?.value || '';

    if (!nombre) return mostrar('El nombre no puede estar vacío.', 'error');

    const valor = Number(precioTexto);
    if (!precioTexto || Number.isNaN(valor) || valor <= 0) {
      // Antes no se validaba nada: se podía guardar un precio como "abc".
      return mostrar('El precio debe ser un número mayor que cero.', 'error');
    }

    if (editando) {
      actualizar(editando, { nombre, precio: valor, descripcion, categoria, imagen });
      mostrar(`"${nombre}" actualizado.`, 'ok');
      salirDeEdicion();
    } else {
      anadir({ nombre, precio: valor, descripcion, categoria, imagen });
      mostrar(`"${nombre}" añadido al catálogo.`, 'ok');
      formulario.reset();
    }

    pintarLista();
  });
}

function salirDeEdicion() {
  editando = null;
  formulario.reset();
  if (campoId) campoId.textContent = '';
  const boton = formulario.querySelector('.button-agregar');
  if (boton) boton.textContent = 'Agregar producto';
}

if (lista) {
  lista.addEventListener('click', (e) => {
    const idEditar = e.target.dataset?.editar;
    const idBorrar = e.target.dataset?.borrar;

    if (idEditar) {
      const p = leer().find((x) => x.id === idEditar);
      if (!p) return;
      editando = p.id;
      document.getElementById('nombre').value = p.nombre;
      document.getElementById('precio').value = p.precio;
      if (document.getElementById('descripcion')) document.getElementById('descripcion').value = p.descripcion || '';
      if (document.getElementById('categoria')) document.getElementById('categoria').value = p.categoria;
      if (document.getElementById('imagen')) document.getElementById('imagen').value = p.imagen;
      if (campoId) campoId.textContent = `Editando: ${p.nombre}`;
      const boton = formulario.querySelector('.button-agregar');
      if (boton) boton.textContent = 'Guardar cambios';
      mostrar('', '');
      formulario.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (idBorrar) {
      const p = leer().find((x) => x.id === idBorrar);
      if (!p) return;
      // Borrar es irreversible para quien lo hace: se confirma antes.
      if (!confirm(`¿Borrar "${p.nombre}" del catálogo?`)) return;
      eliminar(idBorrar);
      if (editando === idBorrar) salirDeEdicion();
      mostrar(`"${p.nombre}" borrado.`, 'ok');
      pintarLista();
    }
  });
}

document.getElementById('btn-restaurar')?.addEventListener('click', () => {
  if (!confirm('Esto devuelve el catálogo a los 18 productos de ejemplo. ¿Seguir?')) return;
  restaurar();
  salirDeEdicion();
  mostrar('Catálogo restaurado.', 'ok');
  pintarLista();
});

// Rellenar el desplegable de categorías desde la misma fuente que la tienda.
const selector = document.getElementById('categoria');
if (selector) {
  selector.innerHTML = CATEGORIAS
    .map((c) => `<option value="${c.id}">${c.nombre}</option>`)
    .join('');
}

pintarLista();
