/*
 * TecnoAndes - M2 Búsqueda básica y M3 Búsqueda avanzada.
 * M2: por nombre, sin distinguir mayúsculas ni tildes.
 * M3: filtros combinables (Y lógico) por categoría, marca, rango de
 * precio (extremos incluidos, defecto 4 del LOGD) y disponibilidad.
 */
const Busqueda = (() => {
  // "Audífonos" y "audifonos" deben encontrar lo mismo
  const normalizar = (t) => (t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

  function porNombre(lista, texto) {
    const q = normalizar(texto);
    return q ? lista.filter((p) => normalizar(p.nombre).includes(q)) : lista;
  }

  function avanzada(lista, f) {
    return lista.filter((p) =>
      (!f.categoria || p.categoria === f.categoria) &&
      (!f.marca || p.marca === f.marca) &&
      (f.min === null || p.precio >= f.min) &&
      (f.max === null || p.precio <= f.max) &&
      (!f.disponibles || Tienda.stock(p.codigo) > 0));
  }

  function aplicar(lista, texto, filtros) {
    return avanzada(porNombre(lista, texto), filtros);
  }

  // Lee el panel de filtros del DOM y devuelve un objeto de filtros
  function leerFiltros(form) {
    const num = (v) => (v === "" || v === null ? null : Number(v));
    return {
      categoria: form.categoria.value,
      marca: form.marca.value,
      min: num(form.min.value),
      max: num(form.max.value),
      disponibles: form.disponibles.checked,
    };
  }

  function llenarOpciones(form) {
    const unicos = (campo) => [...new Set(PRODUCTOS.map((p) => p[campo]))].sort((a, b) => a.localeCompare(b, "es"));
    form.categoria.innerHTML = '<option value="">Todas</option>' + unicos("categoria").map((c) => `<option>${c}</option>`).join("");
    form.marca.innerHTML = '<option value="">Todas</option>' + unicos("marca").map((m) => `<option>${m}</option>`).join("");
  }

  return { porNombre, avanzada, aplicar, leerFiltros, llenarOpciones, normalizar };
})();
