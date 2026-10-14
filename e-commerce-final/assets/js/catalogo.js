/* Catálogo de AluraGeek.
 *
 * El reto original usaba json-server como API. Aquí el sitio se publica en
 * GitHub Pages, donde no hay backend posible, así que los productos viven en
 * localStorage: se puede dar de alta, editar y borrar, y los cambios siguen
 * ahí al volver. La primera visita siembra el catálogo de ejemplo.
 */

const CLAVE = 'aluragreek.productos.v1';

export const CATEGORIAS = [
  { id: 'coleccionables', nombre: 'Coleccionables' },
  { id: 'consolas',       nombre: 'Consolas' },
  { id: 'diversos',       nombre: 'Diversos' },
];

const IMG = (n) => `assets/img/productos/${n}.svg`;

const CATALOGO_INICIAL = [
  { id: 'c1', nombre: 'Lámpara de casco galáctico', precio: 300.00, categoria: 'coleccionables', imagen: IMG(11) },
  { id: 'c2', nombre: 'Set de figuras de bloques',  precio: 199.99, categoria: 'coleccionables', imagen: IMG(12) },
  { id: 'c3', nombre: 'Mini figura de colección',   precio: 149.99, categoria: 'coleccionables', imagen: IMG(13) },
  { id: 'c4', nombre: 'Figura articulada 30 cm',    precio: 274.99, categoria: 'coleccionables', imagen: IMG(14) },
  { id: 'c5', nombre: 'Peluche criatura verde',     precio: 360.00, categoria: 'coleccionables', imagen: IMG(15) },
  { id: 'c6', nombre: 'Figura villano edición negra', precio: 224.99, categoria: 'coleccionables', imagen: IMG(16) },

  { id: 's1', nombre: 'Mando inalámbrico blanco',   precio: 189.00, categoria: 'consolas', imagen: IMG(21) },
  { id: 's2', nombre: 'Consola de nueva generación', precio: 1299.00, categoria: 'consolas', imagen: IMG(22) },
  { id: 's3', nombre: 'Consola retro de 8 bits',    precio: 420.00, categoria: 'consolas', imagen: IMG(23) },
  { id: 's4', nombre: 'Consola híbrida portátil',   precio: 899.00, categoria: 'consolas', imagen: IMG(24) },
  { id: 's5', nombre: 'Consola torre 1 TB',         precio: 1150.00, categoria: 'consolas', imagen: IMG(25) },
  { id: 's6', nombre: 'Portátil retro con cartuchos', precio: 340.00, categoria: 'consolas', imagen: IMG(26) },

  { id: 'd1', nombre: 'Camiseta gamer bordada',     precio: 59.90, categoria: 'diversos', imagen: IMG(31) },
  { id: 'd2', nombre: 'Soporte para mandos',        precio: 79.90, categoria: 'diversos', imagen: IMG(32) },
  { id: 'd3', nombre: 'Peluche erizo azul',         precio: 129.00, categoria: 'diversos', imagen: IMG(33) },
  { id: 'd4', nombre: 'Reloj despertador retro',    precio: 95.00, categoria: 'diversos', imagen: IMG(34) },
  { id: 'd5', nombre: 'Sudadera edición limitada',  precio: 180.00, categoria: 'diversos', imagen: IMG(35) },
  { id: 'd6', nombre: 'Peluche ratón eléctrico',    precio: 145.00, categoria: 'diversos', imagen: IMG(36) },
];

/** Lee el catálogo. Si localStorage no está disponible (modo privado, permisos
 *  bloqueados) se devuelve el catálogo inicial para que la tienda se vea igual. */
export function leer() {
  try {
    const guardado = localStorage.getItem(CLAVE);
    if (!guardado) {
      guardar(CATALOGO_INICIAL);
      return [...CATALOGO_INICIAL];
    }
    const datos = JSON.parse(guardado);
    return Array.isArray(datos) ? datos : [...CATALOGO_INICIAL];
  } catch {
    return [...CATALOGO_INICIAL];
  }
}

export function guardar(productos) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(productos));
    return true;
  } catch {
    return false;
  }
}

export function buscarPorId(id) {
  return leer().find((p) => p.id === id) || null;
}

export function anadir({ nombre, precio, categoria, imagen, descripcion }) {
  const productos = leer();
  const producto = {
    id: 'p' + Date.now().toString(36),
    nombre,
    precio: Number(precio),
    categoria,
    imagen: imagen || IMG(13),
    descripcion: descripcion || '',
  };
  productos.unshift(producto);
  guardar(productos);
  return producto;
}

export function actualizar(id, cambios) {
  const productos = leer();
  const i = productos.findIndex((p) => p.id === id);
  if (i === -1) return null;
  productos[i] = { ...productos[i], ...cambios, precio: Number(cambios.precio ?? productos[i].precio) };
  guardar(productos);
  return productos[i];
}

export function eliminar(id) {
  const productos = leer().filter((p) => p.id !== id);
  guardar(productos);
}

export function restaurar() {
  guardar(CATALOGO_INICIAL);
}

export function porCategoria(productos) {
  return CATEGORIAS.map((c) => ({
    ...c,
    productos: productos.filter((p) => p.categoria === c.id),
  })).filter((c) => c.productos.length > 0);
}

export function filtrar(productos, texto) {
  const q = texto.trim().toLowerCase();
  if (!q) return productos;
  return productos.filter((p) => p.nombre.toLowerCase().includes(q));
}

export const precio = (valor) =>
  new Intl.NumberFormat('es-DO', { style: 'currency', currency: 'USD' }).format(valor);
