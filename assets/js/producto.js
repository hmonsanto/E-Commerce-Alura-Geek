/* Ficha de producto: se rellena con el id que llega en la URL
 * (producto.html?id=s4). Antes era una maqueta fija con "Producto XYZ". */

import { buscarPorId, leer, precio } from './catalogo.js';

const escapar = (t) => String(t).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

// Las rutas del catálogo son relativas a la raíz del sitio, y esta página
// cuelga de assets/screens/, así que hay que subir dos niveles.
const ruta = (r) => (r.startsWith('http') ? r : `../../${r}`);

const id = new URLSearchParams(location.search).get('id');
const producto = id ? buscarPorId(id) : null;

const ficha = document.querySelector('.producto__card');

if (ficha) {
  if (!producto) {
    ficha.innerHTML = `
      <div class="productos__card___base">
        <h5 class="productos__card___titulo">Producto no encontrado</h5>
        <p class="productos__card___descripcion">
          Puede que lo hayas borrado desde el panel.
          <a href="../../index.html">Volver a la tienda</a>.
        </p>
      </div>`;
  } else {
    document.title = `${producto.nombre} — AluraGeek`;
    ficha.innerHTML = `
      <img class="productos__card___imagen productos__card___imagen-producto"
           src="${ruta(producto.imagen)}" alt="${escapar(producto.nombre)}">
      <div class="productos__card___base">
        <div class="productos__card___header">
          <h5 class="productos__card___titulo">${escapar(producto.nombre)}</h5>
          <span class="productos__card___precio">${precio(producto.precio)}</span>
        </div>
        <div class="productos__card___descripcion">
          ${escapar(producto.descripcion || 'Sin descripción.')}
        </div>
      </div>`;
  }
}

// Relacionados: otros productos de la misma categoría.
const relacionados = document.querySelector('.producto ~ .productos__items .productos__contenido')
  || document.querySelectorAll('.productos__contenido')[0];

if (relacionados && producto) {
  const otros = leer()
    .filter((p) => p.categoria === producto.categoria && p.id !== producto.id)
    .slice(0, 6);

  relacionados.innerHTML = otros.map((p) => `
    <article class="productos__card">
      <img class="productos__card___imagen" src="${ruta(p.imagen)}" alt="${escapar(p.nombre)}" loading="lazy">
      <div class="productos__card___base">
        <div class="productos__card___header">
          <h5 class="productos__card___titulo">${escapar(p.nombre)}</h5>
          <span class="productos__card___precio">${precio(p.precio)}</span>
        </div>
        <div class="productos__card___descripcion">
          <a href="./producto.html?id=${encodeURIComponent(p.id)}">Ver producto</a>
        </div>
      </div>
    </article>`).join('');
}
