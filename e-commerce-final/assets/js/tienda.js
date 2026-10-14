/* Portada de la tienda: pinta el catálogo desde los datos y filtra al buscar.
 * Antes las tarjetas estaban escritas a mano en el HTML, todas con el mismo
 * nombre ("Producto XYZ"), y el buscador no hacía nada. */

import { leer, porCategoria, filtrar, precio } from './catalogo.js';

const contenedor = document.getElementById('catalogo');
const campoBusca = document.getElementById('buscar');
const avisoVacio = document.getElementById('sin-resultados');

if (contenedor) {
  let termino = '';

  const tarjeta = (p) => `
    <article class="productos__card">
      <img class="productos__card___imagen" src="${p.imagen}" alt="${escapar(p.nombre)}" loading="lazy">
      <div class="productos__card___base">
        <div class="productos__card___header">
          <h5 class="productos__card___titulo">${escapar(p.nombre)}</h5>
          <span class="productos__card___precio">${precio(p.precio)}</span>
        </div>
        <div class="productos__card___descripcion">
          <a href="./assets/screens/producto.html?id=${encodeURIComponent(p.id)}">Ver producto</a>
        </div>
      </div>
    </article>`;

  const seccion = (c) => `
    <div class="productos__items" id="${c.id}">
      <div class="productos__info">
        <div class="productos__header">
          <h4 class="productos__titulo">${c.nombre}</h4>
          <span class="productos__cuenta">${c.productos.length} producto${c.productos.length === 1 ? '' : 's'}</span>
        </div>
      </div>
      <div class="productos__contenido">
        ${c.productos.map(tarjeta).join('')}
      </div>
    </div>`;

  function pintar() {
    const encontrados = filtrar(leer(), termino);
    const grupos = porCategoria(encontrados);

    contenedor.innerHTML = grupos.map(seccion).join('');

    const hay = encontrados.length > 0;
    avisoVacio.hidden = hay;
    if (!hay) avisoVacio.textContent = `No encontramos nada para "${termino}".`;
  }

  if (campoBusca) {
    // Se filtra mientras se escribe; el submit no recarga la página.
    campoBusca.addEventListener('input', (e) => {
      termino = e.target.value;
      pintar();
    });
    campoBusca.form?.addEventListener('submit', (e) => e.preventDefault());
  }

  pintar();
}

/** Los nombres de producto los escribe quien usa la tienda, así que se
 *  escapan antes de inyectarlos como HTML. */
export function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}
