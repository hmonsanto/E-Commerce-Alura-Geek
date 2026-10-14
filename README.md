# AluraGeek

Tienda en línea del reto front-end del programa **Oracle ONE / Alura Latam**.

**Demo:** https://hmonsanto.github.io/E-Commerce-Alura-Geek/

## Qué hace

- Catálogo por categorías, generado desde los datos (no escrito a mano en el HTML).
- Buscador que filtra mientras se escribe.
- Ficha de producto con productos similares de la misma categoría.
- Panel para dar de alta, editar y borrar productos, en `assets/screens/agregar-producto.html`.

## Sobre los datos

El reto original usaba `json-server` como API. Como el sitio se publica en
GitHub Pages, donde no hay backend, los productos se guardan en el
`localStorage` del navegador: los cambios que hagas persisten en tu equipo,
pero no se comparten con nadie más. Desde el panel se puede restaurar el
catálogo de ejemplo en cualquier momento.

## Estructura

```
index.html                     portada
assets/js/catalogo.js          datos y persistencia
assets/js/tienda.js            catálogo y buscador
assets/js/producto.js          ficha de producto
assets/js/admin.js             alta, edición y borrado
assets/js/validations.js       validación del formulario
assets/screens/                producto, alta y login
```

---

Hecho por [Henry Monsanto](https://hmonsanto.github.io).
