# Bosque Tech · Catálogo Angular

Proyecto de la Actividad 1 de Angular. El catálogo usa ocho productos locales y funciona sin API ni base de datos. El stock de prueba se reinicia al recargar.

## Cómo abrirlo

1. Ejecute `npm ci`.
2. Ejecute `npm start`.
3. Abra http://localhost:4200.

## Prueba de compra

La Dell Inspiron 14 empieza con una unidad. Pulse **Comprar** en su tarjeta y compruebe que pasa a **Agotado** y se deshabilita el botón. La HP ProDesk empieza agotada.

`lista-productos` recorre los productos con `@for` y actualiza el stock al recibir el evento de compra. `tarjeta-producto` recibe los datos con `@Input()`, muestra el estado con `@if` y emite el identificador con `@Output()`.
