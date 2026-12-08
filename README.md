# TecnoAndes: catálogo virtual (versión final)

Prototipo del proyecto grupal del módulo Desarrollo de software en equipos (TSP), Politécnico Grancolombiano.

## Cómo abrirlo

Abran `index.html` en Chrome, Edge o Firefox. No hace falta servidor ni instalar nada. También está publicado en GitHub Pages: [URL].

## Módulos

| Módulo | Qué hace |
|---|---|
| Catálogo | 24 artículos en 6 categorías con imagen, precio y aviso de stock |
| M1 Registro e inicio de sesión | Validaciones, correos sin duplicados, contraseña guardada como SHA-256, sesión persistente |
| M2 Búsqueda básica | Por nombre, sin distinguir mayúsculas ni tildes |
| M3 Búsqueda avanzada | Categoría, marca, rango de precio (extremos incluidos) y solo disponibles; se combina con M2 |
| M4 Artículos y características | Ficha ampliada al hacer clic en la imagen |
| M5 Compra por artículo | Desde la ficha; respeta el stock, exige sesión y descuenta el inventario |
| M6 Carrito de compras | Cantidades, subtotal, total, eliminar y confirmar pedido con sesión |
| Estilos | Diseño completo y versión para celular |

Un visitante puede llenar el carrito, pero solo confirma la compra después de iniciar sesión.

## Estructura

```
index.html          página, ventanas de ficha, carrito y cuenta
css/estilos.css     estilos y versión móvil
js/productos.js     datos del catálogo (24 artículos)
js/tienda.js        stock y pedidos
js/auth.js          M1
js/busqueda.js      M2 y M3
js/catalogo.js      tarjetas (catálogo) y ficha (M4)
js/carrito.js       M6
js/app.js           une la interfaz con los módulos (incluye la compra de M5)
img/                imágenes provisionales por artículo (SVG)
```

Tamaño: 599 líneas de código sin líneas en blanco ni comentarios (sin contar productos.js).

## Datos guardados en el navegador

`ta_usuarios`, `ta_sesion`, `ta_carrito`, `ta_stock` (unidades vendidas) y `ta_pedidos`. Para volver al estado inicial, borren los datos del sitio en el navegador.

## Pruebas

25 casos de aceptación ejecutados en un navegador automatizado: 25 de 25 superados (ver la hoja Pruebas del libro TSPi).
