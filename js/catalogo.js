/*
 * TecnoAndes - Catálogo (T18) y M4 Artículos y características.
 * Pinta las tarjetas y la ficha ampliada que se abre al hacer clic en la imagen.
 */
const Catalogo = (() => {
  const formatoPrecio = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

  function etiquetaStock(stock) {
    if (stock === 0) return '<span class="stock agotado">Agotado</span>';
    if (stock <= 5) return `<span class="stock pocas">Quedan ${stock}</span>`;
    return `<span class="stock">${stock} disponibles</span>`;
  }

  function tarjeta(p) {
    return `
      <article class="tarjeta" data-codigo="${p.codigo}">
        <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" data-ficha="${p.codigo}" title="Ver características">
        <div class="tarjeta-cuerpo">
          <p class="categoria">${p.categoria} · ${p.marca}</p>
          <h3>${p.nombre}</h3>
          <p class="precio">${formatoPrecio.format(p.precio)}</p>
          ${etiquetaStock(Tienda.stock(p.codigo))}
        </div>
      </article>`;
  }

  function render(contenedor, lista) {
    contenedor.innerHTML = lista.length
      ? lista.map(tarjeta).join("")
      : '<p class="vacio">No encontramos artículos con esos criterios. Prueba con otra palabra o quita algún filtro.</p>';
    document.getElementById("conteo").textContent = `${lista.length} de ${PRODUCTOS.length} artículos`;
  }

  // M4: ficha ampliada. M5: compra desde la ficha (cantidad limitada al stock).
  function ficha(p) {
    const disp = Tienda.stock(p.codigo);
    const filas = Object.entries(p.caracteristicas).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("");
    const compra = disp > 0
      ? `<div class="compra">
           <label>Cantidad <input type="number" id="cantidad" min="1" max="${disp}" value="1"></label>
           <button class="btn-sec" id="btn-agregar">Agregar al carrito</button>
           <button class="btn" id="btn-comprar">Comprar ahora</button>
         </div>`
      : '<p class="sin-stock">Este artículo está agotado por ahora.</p>';
    return `
      <div class="ficha">
        <img src="${p.imagen}" alt="${p.nombre}">
        <div>
          <p class="categoria">${p.categoria} · ${p.marca} · Código ${p.codigo}</p>
          <h2>${p.nombre}</h2>
          <p class="precio grande">${formatoPrecio.format(p.precio)}</p>
          ${etiquetaStock(disp)}
          <p>${p.descripcion}</p>
          <table class="caracteristicas">${filas}</table>
          ${compra}
          <ul class="errores" id="errores-ficha"></ul>
        </div>
      </div>`;
  }

  return { render, ficha, formatoPrecio };
})();
