// pruebas.js · Comprueba cada reto con una API simulada (no necesita internet).
// ⚠️ No modifiques este archivo: arregla los archivos de la carpeta retos/.

const fetchOriginal = window.fetch;

// Respuesta simulada de una API
const respuestaJson = (cuerpo, status = 200) =>
  new Response(JSON.stringify(cuerpo), { status, headers: { "Content-Type": "application/json" } });

// fetch falso que responde después de `demora` ms y respeta la cancelación (signal)
function fetchFalso(responder, demora = 50) {
  return (url, opciones = {}) =>
    new Promise((resolver, rechazar) => {
      const t = setTimeout(() => resolver(responder(url)), demora);
      opciones.signal?.addEventListener("abort", () => {
        clearTimeout(t);
        rechazar(new DOMException("La solicitud fue cancelada", "AbortError"));
      });
    });
}

// Si una prueba tarda más de 2,5 s, la damos por fallida (así el reto 5 sin arreglar no congela la página)
function conTiempo(promesa, ms = 2500) {
  return Promise.race([
    promesa,
    new Promise((_, rechazar) => setTimeout(() => rechazar(new Error("La prueba se quedó esperando para siempre")), ms)),
  ]);
}

const verificar = (condicion, mensaje) => {
  if (!condicion) throw new Error(mensaje);
};

export const PRUEBAS = [
  {
    numero: 1,
    clave: "QVdB",
    async correr(modulo) {
      window.fetch = fetchFalso(() => respuestaJson({ products: [{ title: "iPhone 6" }, { title: "MacBook Pro" }] }));
      const nombres = await modulo.obtenerNombres("https://api.prueba/products");
      verificar(Array.isArray(nombres), "No devolvió un arreglo");
      verificar(nombres.join() === "iPhone 6,MacBook Pro", `Devolvió ${JSON.stringify(nombres)}`);
    },
  },
  {
    numero: 2,
    clave: "T0tT",
    async correr(modulo) {
      window.fetch = fetchFalso(() => respuestaJson({ id: 1, title: "iPhone 6" }));
      const datos = await modulo.obtenerProducto("https://api.prueba/products/1");
      verificar(datos?.title === "iPhone 6", "Con 200 no devolvió el producto");
      window.fetch = fetchFalso(() => respuestaJson({ message: "Not found" }, 404));
      let error = null;
      try {
        await modulo.obtenerProducto("https://api.prueba/products/999");
      } catch (e) {
        error = e;
      }
      verificar(error !== null, "Con 404 no lanzó ningún error");
      verificar(String(error.message).includes("404"), "El mensaje del error no incluye el código 404");
    },
  },
  {
    numero: 3,
    clave: "Q0FU",
    async correr(modulo) {
      const bien = await modulo.cargarSeguro(async () => [1, 2, 3]);
      verificar(bien?.ok === true && bien.datos.length === 3, "Con éxito no devolvió { ok: true, datos }");
      const mal = await modulo.cargarSeguro(async () => {
        throw new Error("Sin conexión");
      });
      verificar(mal !== undefined, "Con error devolvió undefined: el catch no hace nada");
      verificar(mal.ok === false, "Con error, ok debería ser false");
      verificar(mal.mensaje === "Sin conexión", "Con error no devolvió el mensaje del error");
    },
  },
  {
    numero: 4,
    clave: "RklO",
    async correr(modulo) {
      const ui = { cargando: false };
      const r = await modulo.conIndicador(async () => "listo", ui);
      verificar(r === "listo" && ui.cargando === false, "Con éxito, ui.cargando no volvió a false");
      let salioError = false;
      try {
        await modulo.conIndicador(async () => {
          throw new Error("Falló la red");
        }, ui);
      } catch {
        salioError = true;
      }
      verificar(salioError, "El error se escondió: debe seguir saliendo");
      verificar(ui.cargando === false, "Con error, ui.cargando se quedó en true (cargando eterno)");
    },
  },
  {
    numero: 5,
    clave: "QUJP",
    async correr(modulo) {
      window.fetch = fetchFalso(() => respuestaJson({ ok: true }), 50);
      const rapido = await modulo.pedirConLimite("https://api.prueba/rapida", 1000);
      verificar(rapido?.ok === true, "Con una API rápida no devolvió el JSON");
      window.fetch = fetchFalso(() => respuestaJson({ ok: true }), 60000);
      let error = null;
      try {
        await conTiempo(modulo.pedirConLimite("https://api.prueba/lenta", 300), 2000);
      } catch (e) {
        error = e;
      }
      verificar(error !== null, "Con una API lenta no lanzó error");
      verificar(error.name === "AbortError", error.message.includes("esperando") ? "Se quedó esperando: falta el tiempo límite" : `Lanzó ${error.name}, se esperaba AbortError`);
    },
  },
];

export async function correrPrueba(prueba) {
  try {
    const modulo = await import(`./retos/reto${prueba.numero}.js?v=${Date.now()}`);
    await conTiempo(prueba.correr(modulo));
    return { paso: true, codigo: atob(prueba.clave) };
  } catch (error) {
    return { paso: false, motivo: error.message };
  } finally {
    window.fetch = fetchOriginal;
  }
}

export const CODIGO_SALIDA = PRUEBAS.map((p) => atob(p.clave)).join("-");
