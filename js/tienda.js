/*
 * TecnoAndes - Inventario y pedidos (apoyo de M5 y M6).
 * El stock inicial viene de productos.js; las ventas se descuentan y se
 * guardan en localStorage para que el inventario se mantenga entre visitas.
 */
const Tienda = (() => {
  const CLAVE_STOCK = "ta_stock";
  const CLAVE_PEDIDOS = "ta_pedidos";

  function leer(clave, porDefecto) {
    try {
      return JSON.parse(localStorage.getItem(clave)) ?? porDefecto;
    } catch (e) {
      return porDefecto;
    }
  }

  function vendidos() {
    return leer(CLAVE_STOCK, {});
  }

  function producto(codigo) {
    return PRODUCTOS.find((p) => p.codigo === codigo);
  }

  // Unidades disponibles = stock inicial - unidades ya vendidas
  function stock(codigo) {
    const p = producto(codigo);
    return p ? Math.max(0, p.stock - (vendidos()[codigo] || 0)) : 0;
  }

  // Registra un pedido con una o varias líneas {codigo, cantidad}.
  function registrarPedido(lineas, usuario) {
    for (const l of lineas) {
      if (!Number.isInteger(l.cantidad) || l.cantidad < 1) return { ok: false, error: "Cantidad no válida." };
      if (l.cantidad > stock(l.codigo)) {
        return { ok: false, error: `Solo quedan ${stock(l.codigo)} unidades de ${producto(l.codigo).nombre}.` };
      }
    }
    const v = vendidos();
    lineas.forEach((l) => (v[l.codigo] = (v[l.codigo] || 0) + l.cantidad));
    localStorage.setItem(CLAVE_STOCK, JSON.stringify(v));

    const pedidos = leer(CLAVE_PEDIDOS, []);
    const numero = "TA-" + String(pedidos.length + 1).padStart(4, "0");
    const total = lineas.reduce((s, l) => s + producto(l.codigo).precio * l.cantidad, 0);
    pedidos.push({ numero, correo: usuario.correo, fecha: new Date().toISOString(), lineas, total });
    localStorage.setItem(CLAVE_PEDIDOS, JSON.stringify(pedidos));
    return { ok: true, numero, total };
  }

  return { producto, stock, registrarPedido };
})();
