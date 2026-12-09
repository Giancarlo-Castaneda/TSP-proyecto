/*
 * TecnoAndes - M1 Registro e inicio de sesión (tarea T19).
 * Responsable: Gerente de implementación.
 *
 * Los usuarios y la sesión se guardan en localStorage. La contraseña no se
 * guarda en texto plano: se almacena su hash SHA-256.
 */
const Auth = (() => {
  const CLAVE_USUARIOS = "ta_usuarios";
  const CLAVE_SESION = "ta_sesion";
  const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function leerUsuarios() {
    try {
      return JSON.parse(localStorage.getItem(CLAVE_USUARIOS)) || [];
    } catch (e) {
      return [];
    }
  }

  function guardarUsuarios(lista) {
    localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista));
  }

  async function hash(texto) {
    if (window.crypto && crypto.subtle) {
      const datos = new TextEncoder().encode(texto);
      const buffer = await crypto.subtle.digest("SHA-256", datos);
      return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Respaldo para navegadores sin crypto.subtle (no es seguro, solo para el prototipo)
    let h = 0;
    for (let i = 0; i < texto.length; i++) h = (h * 31 + texto.charCodeAt(i)) | 0;
    return "x" + h;
  }

  // Devuelve una lista de errores; si está vacía, los datos son válidos.
  function validarRegistro({ nombre, correo, clave, confirmacion }) {
    const errores = [];
    if (!nombre || nombre.trim().length < 3) errores.push("Escribe tu nombre completo (mínimo 3 letras).");
    if (!REGEX_CORREO.test((correo || "").trim())) errores.push("El correo no tiene un formato válido.");
    if (!clave || clave.length < 8) errores.push("La contraseña debe tener al menos 8 caracteres.");
    else if (!/\d/.test(clave) || !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(clave)) errores.push("La contraseña debe combinar letras y números.");
    if (clave !== confirmacion) errores.push("Las contraseñas no coinciden.");
    return errores;
  }

  async function registrar(datos) {
    const errores = validarRegistro(datos);
    const correo = (datos.correo || "").trim().toLowerCase();
    const usuarios = leerUsuarios();
    if (usuarios.some((u) => u.correo === correo)) errores.push("Ya existe una cuenta con ese correo.");
    if (errores.length) return { ok: false, errores };

    usuarios.push({ nombre: datos.nombre.trim(), correo, clave: await hash(datos.clave), creado: new Date().toISOString() });
    guardarUsuarios(usuarios);
    iniciarSesionInterna({ nombre: datos.nombre.trim(), correo });
    return { ok: true };
  }

  async function iniciarSesion(correo, clave) {
    correo = (correo || "").trim().toLowerCase();
    const usuario = leerUsuarios().find((u) => u.correo === correo);
    // Mismo mensaje en ambos casos para no revelar qué correos existen
    if (!usuario || usuario.clave !== (await hash(clave || ""))) {
      return { ok: false, errores: ["Correo o contraseña incorrectos."] };
    }
    iniciarSesionInterna({ nombre: usuario.nombre, correo: usuario.correo });
    return { ok: true };
  }

  function iniciarSesionInterna(usuario) {
    localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
  }

  function cerrarSesion() {
    localStorage.removeItem(CLAVE_SESION);
  }

  function usuarioActual() {
    try {
      return JSON.parse(localStorage.getItem(CLAVE_SESION));
    } catch (e) {
      return null;
    }
  }

  return { registrar, iniciarSesion, cerrarSesion, usuarioActual, validarRegistro };
})();
