/*
 * TecnoAndes - Controlador de la página principal.
 * Une M1 (cuenta), M2-M3 (búsquedas), M4-M5 (ficha y compra) y M6 (carrito).
 */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const zonaUsuario = $("zona-usuario");
  const modalCuenta = $("modal-cuenta");
  const modalFicha = $("modal-ficha");
  const panelCarrito = $("panel-carrito");
  const formRegistro = $("form-registro");
  const formIngreso = $("form-ingreso");
  const formFiltros = $("filtros");
  const buscador = $("buscador");
  const aviso = $("aviso");
  let accionPendiente = null; // lo que se hace al iniciar sesión (p. ej. confirmar el pedido)

  // ---------------- catálogo y búsquedas (M2, M3)
  Busqueda.llenarOpciones(formFiltros);
  function refrescar() {
    Catalogo.render($("catalogo"), Busqueda.aplicar(PRODUCTOS, buscador.value, Busqueda.leerFiltros(formFiltros)));
  }
  buscador.addEventListener("input", refrescar);
  formFiltros.addEventListener("input", refrescar);
  formFiltros.addEventListener("reset", () => setTimeout(refrescar, 0));
  $("btn-filtros").onclick = () => formFiltros.classList.toggle("abierto");

  // ---------------- avisos
  let temporizador;
  function avisar(texto) {
    aviso.textContent = texto;
    aviso.hidden = false;
    clearTimeout(temporizador);
    temporizador = setTimeout(() => (aviso.hidden = true), 3500);
  }

  // ---------------- cuenta (M1)
  function pintarUsuario() {
    const u = Auth.usuarioActual();
    if (u) {
      zonaUsuario.innerHTML = `<span class="saludo">Hola, ${u.nombre.split(" ")[0]}</span>
        <button id="btn-salir" class="btn-sec">Cerrar sesión</button>`;
      $("btn-salir").onclick = () => { Auth.cerrarSesion(); pintarUsuario(); };
    } else {
      zonaUsuario.innerHTML = `<button id="btn-ingresar" class="btn-sec">Iniciar sesión</button>
        <button id="btn-registrarse" class="btn">Crear cuenta</button>`;
      $("btn-ingresar").onclick = () => abrirCuenta("ingreso");
      $("btn-registrarse").onclick = () => abrirCuenta("registro");
    }
  }
  function abrirCuenta(pestana, mensaje) {
    modalCuenta.hidden = false;
    $("mensaje-cuenta").textContent = mensaje || "";
    mostrarPestana(pestana);
  }
  function cerrarCuenta() {
    modalCuenta.hidden = true;
    formRegistro.reset();
    formIngreso.reset();
    modalCuenta.querySelectorAll(".errores").forEach((e) => (e.innerHTML = ""));
  }
  function mostrarPestana(pestana) {
    formRegistro.hidden = pestana !== "registro";
    formIngreso.hidden = pestana !== "ingreso";
    document.querySelectorAll(".pestana").forEach((b) => b.classList.toggle("activa", b.dataset.pestana === pestana));
  }
  const mostrarErrores = (el, errores) => (el.innerHTML = errores.map((e) => `<li>${e}</li>`).join(""));
  function trasIngresar() {
    cerrarCuenta();
    pintarUsuario();
    if (accionPendiente) { const a = accionPendiente; accionPendiente = null; a(); }
  }
  document.querySelectorAll(".pestana").forEach((b) => (b.onclick = () => mostrarPestana(b.dataset.pestana)));
  formRegistro.addEventListener("submit", async (e) => {
    e.preventDefault();
    const r = await Auth.registrar(Object.fromEntries(new FormData(formRegistro)));
    r.ok ? trasIngresar() : mostrarErrores(formRegistro.querySelector(".errores"), r.errores);
  });
  formIngreso.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(formIngreso));
    const r = await Auth.iniciarSesion(d.correo, d.clave);
    r.ok ? trasIngresar() : mostrarErrores(formIngreso.querySelector(".errores"), r.errores);
  });

  // Ejecuta una acción que exige sesión; si no hay, pide iniciar sesión primero
  function conSesion(accion) {
    if (Auth.usuarioActual()) return accion();
    accionPendiente = accion;
    abrirCuenta("ingreso", "Inicia sesión o crea una cuenta para confirmar tu compra.");
  }

  // ---------------- ficha (M4) y compra por artículo (M5)
  function abrirFicha(codigo) {
    const p = Tienda.producto(codigo);
    $("contenido-ficha").innerHTML = Catalogo.ficha(p);
    modalFicha.hidden = false;
    const cantidad = () => parseInt($("cantidad").value, 10);
    const errores = $("errores-ficha");
    if ($("btn-agregar")) {
      $("btn-agregar").onclick = () => {
        const r = Carrito.agregar(codigo, cantidad());
        r.ok ? (cerrarFicha(), avisar(`${p.nombre} se agregó al carrito.`)) : mostrarErrores(errores, [r.error]);
      };
      $("btn-comprar").onclick = () => {
        const n = cantidad();
        if (!(n >= 1 && n <= Tienda.stock(codigo))) return mostrarErrores(errores, [`Elige entre 1 y ${Tienda.stock(codigo)} unidades.`]);
        cerrarFicha();
        conSesion(() => {
          const r = Tienda.registrarPedido([{ codigo, cantidad: n }], Auth.usuarioActual());
          if (r.ok) { refrescar(); avisar(`Pedido ${r.numero} confirmado. Total: ${Catalogo.formatoPrecio.format(r.total)}.`); }
          else avisar(r.error);
        });
      };
    }
  }
  const cerrarFicha = () => (modalFicha.hidden = true);
  $("catalogo").addEventListener("click", (e) => {
    const codigo = e.target.dataset.ficha;
    if (codigo) abrirFicha(codigo);
  });

  // ---------------- carrito (M6)
  function pintarCarrito() {
    const { lineas, unidades, total } = Carrito.resumen();
    $("contador-carrito").textContent = unidades;
    $("lineas-carrito").innerHTML = lineas.length
      ? lineas.map((l) => `
        <li data-codigo="${l.codigo}">
          <img src="${l.producto.imagen}" alt="">
          <div class="linea-info">
            <strong>${l.producto.nombre}</strong>
            <span>${Catalogo.formatoPrecio.format(l.producto.precio)} c/u</span>
            <div class="cantidad">
              <button data-accion="menos" aria-label="Quitar una unidad">−</button>
              <span>${l.cantidad}</span>
              <button data-accion="mas" aria-label="Agregar una unidad">+</button>
              <button data-accion="quitar" class="quitar">Eliminar</button>
            </div>
          </div>
          <span class="subtotal">${Catalogo.formatoPrecio.format(l.subtotal)}</span>
        </li>`).join("")
      : '<li class="vacio">Tu carrito está vacío.</li>';
    $("total-carrito").textContent = Catalogo.formatoPrecio.format(total);
    $("btn-confirmar").disabled = !lineas.length;
  }
  Carrito.alCambiar(pintarCarrito);
  $("btn-carrito").onclick = () => { pintarCarrito(); panelCarrito.hidden = false; };
  $("lineas-carrito").addEventListener("click", (e) => {
    const accion = e.target.dataset.accion;
    const li = e.target.closest("li[data-codigo]");
    if (!accion || !li) return;
    const codigo = li.dataset.codigo;
    const actual = Carrito.resumen().lineas.find((l) => l.codigo === codigo).cantidad;
    if (accion === "quitar") Carrito.quitar(codigo);
    if (accion === "menos") actual > 1 ? Carrito.cambiarCantidad(codigo, actual - 1) : Carrito.quitar(codigo);
    if (accion === "mas") {
      if (actual >= Tienda.stock(codigo)) avisar("No hay más unidades disponibles de este artículo.");
      else Carrito.cambiarCantidad(codigo, actual + 1);
    }
  });
  $("btn-confirmar").onclick = () => {
    panelCarrito.hidden = true;
    conSesion(() => {
      const r = Carrito.confirmar(Auth.usuarioActual());
      if (r.ok) { refrescar(); avisar(`Pedido ${r.numero} confirmado. Total: ${Catalogo.formatoPrecio.format(r.total)}.`); }
      else avisar(r.error);
    });
  };

  // ---------------- cierre de ventanas
  document.querySelectorAll("[data-cerrar]").forEach((b) => (b.onclick = () => {
    if (b.dataset.cerrar === "cuenta") { accionPendiente = null; cerrarCuenta(); }
    if (b.dataset.cerrar === "ficha") cerrarFicha();
    if (b.dataset.cerrar === "carrito") panelCarrito.hidden = true;
  }));
  [modalCuenta, modalFicha, panelCarrito].forEach((m) => m.addEventListener("click", (e) => {
    if (e.target === m) m.querySelector("[data-cerrar]").click();
  }));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    [modalCuenta, modalFicha, panelCarrito].forEach((m) => { if (!m.hidden) m.querySelector("[data-cerrar]").click(); });
  });

  refrescar();
  pintarUsuario();
  pintarCarrito();
});
