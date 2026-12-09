/*
 * TecnoAndes - M6 Carrito de compras.
 * Un visitante puede llenar el carrito, pero solo confirma el pedido con
 * sesión activa (acuerdo del acta L-02, validado con el docente).
 */
const Carrito = (() => {
  const CLAVE = "ta_carrito";
  let alCambiar = () => {};

  function leer() {
    try {
      return JSON.parse(localStorage.getItem(CLAVE)) || [];
    } catch (e) {
      return [];
    }
  }

  function guardar(items) {
    localStorage.setItem(CLAVE, JSON.stringify(items));
    alCambiar();
  }

  function agregar(codigo, cantidad) {
    const items = leer();
    const item = items.find((i) => i.codigo === codigo);
    const enCarrito = item ? item.cantidad : 0;
    const max = Tienda.stock(codigo);
    if (enCarrito + cantidad > max) return { ok: false, error: `No hay suficientes unidades: quedan ${max} y ya tienes ${enCarrito} en el carrito.` };
    if (item) item.cantidad += cantidad;
    else items.push({ codigo, cantidad });
    guardar(items);
    return { ok: true };
  }

  function cambiarCantidad(codigo, cantidad) {
    const items = leer();
    const item = items.find((i) => i.codigo === codigo);
    if (!item) return;
    item.cantidad = Math.max(1, Math.min(cantidad, Tienda.stock(codigo)));
    guardar(items);
  }

  function quitar(codigo) {
    guardar(leer().filter((i) => i.codigo !== codigo));
  }

  function vaciar() {
    guardar([]);
  }

  // Líneas con producto, subtotal y total recalculado (criterio de aceptación de M6)
  function resumen() {
    const lineas = leer().map((i) => {
      const p = Tienda.producto(i.codigo);
      return { ...i, producto: p, subtotal: p.precio * i.cantidad };
    });
    return { lineas, unidades: lineas.reduce((s, l) => s + l.cantidad, 0), total: lineas.reduce((s, l) => s + l.subtotal, 0) };
  }

  function confirmar(usuario) {
    const { lineas } = resumen();
    if (!lineas.length) return { ok: false, error: "El carrito está vacío." };
    const r = Tienda.registrarPedido(lineas.map((l) => ({ codigo: l.codigo, cantidad: l.cantidad })), usuario);
    if (r.ok) vaciar();
    return r;
  }

  return { agregar, cambiarCantidad, quitar, vaciar, resumen, confirmar, alCambiar: (fn) => (alCambiar = fn) };
})();
