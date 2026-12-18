// caos.js · MODO CAOS: provoca fallos a propósito para probar el manejo de errores.
// Reemplaza window.fetch por una versión que puede fallar según el modo elegido.
// Herramienta de laboratorio: en una tienda real NO se incluye este archivo.

import { bitacora } from "./bitacora.js";
import { crearElemento } from "./dom.js";

const fetchReal = window.fetch.bind(window);
let modo = "normal";
let contador = 0;

const MODOS = [
  ["normal", "✅ Normal", "La API responde bien"],
  ["sin-red", "📡 Sin internet", "fetch no recibe respuesta"],
  ["lento", "🐢 API lenta", "Tarda 8 s (el límite es 6 s)"],
  ["404", "🔎 Error 404", "El recurso no existe"],
  ["500", "🛠️ Error 500", "Falla el servidor"],
  ["json-roto", "🧩 JSON roto", "Llega texto que no es JSON"],
  ["vacio", "📭 Catálogo vacío", "La API responde 200 sin productos"],
  ["intermitente", "🎲 Intermitente", "Falla 1 de cada 2 solicitudes"],
];

const json = (cuerpo, status) =>
  new Response(JSON.stringify(cuerpo), { status, headers: { "Content-Type": "application/json" } });

// Espera que se puede cancelar con AbortController (igual que un fetch real)
function esperarCancelable(ms, senal) {
  return new Promise((resolver, rechazar) => {
    const t = setTimeout(resolver, ms);
    senal?.addEventListener("abort", () => {
      clearTimeout(t);
      rechazar(new DOMException("La solicitud fue cancelada", "AbortError"));
    });
  });
}

window.fetch = async (url, opciones = {}) => {
  if (!String(url).includes("dummyjson.com") || modo === "normal") return fetchReal(url, opciones);
  contador++;
  await esperarCancelable(300, opciones.signal); // un poco de "red" para que se vea el cargando
  if (modo === "sin-red") throw new TypeError("Failed to fetch");
  if (modo === "lento") {
    await esperarCancelable(8000, opciones.signal);
    return fetchReal(url, opciones);
  }
  if (modo === "404") return json({ message: "Not found" }, 404);
  if (modo === "500") return json({ message: "Internal Server Error" }, 500);
  if (modo === "json-roto") return new Response("{ products: [ esto no es JSON", { status: 200 });
  if (modo === "vacio") return json({ products: [], total: 0, skip: 0, limit: 0 }, 200);
  if (modo === "intermitente" && contador % 2 === 1) return json({ message: "Service Unavailable" }, 503);
  return fetchReal(url, opciones);
};

// ----- Panel flotante -----
const panel = crearElemento("aside", { clase: "caos" });
panel.innerHTML = `
  <details>
    <summary>🧪 Modo caos</summary>
    <p class="caos-ayuda">Elige un fallo y pulsa <strong>Recargar catálogo</strong>.</p>
    <div class="caos-modos"></div>
    <button type="button" class="caos-recargar">↻ Recargar catálogo</button>
    <h4>Bitácora de errores</h4>
    <ol class="caos-bitacora"></ol>
  </details>`;

const contModos = panel.querySelector(".caos-modos");
for (const [valor, texto, ayuda] of MODOS) {
  const label = crearElemento("label", { clase: "caos-modo" });
  const radio = crearElemento("input");
  radio.type = "radio";
  radio.name = "modoCaos";
  radio.value = valor;
  radio.checked = valor === modo;
  label.append(radio, crearElemento("span", { texto }), crearElemento("small", { texto: ayuda }));
  contModos.append(label);
}

contModos.addEventListener("change", (evento) => {
  modo = evento.target.value;
  contador = 0;
});

panel.querySelector(".caos-recargar").addEventListener("click", () => {
  document.dispatchEvent(new CustomEvent("caos:recargar"));
});

function pintarBitacora() {
  const lista = panel.querySelector(".caos-bitacora");
  lista.replaceChildren(
    ...bitacora.map((e) => crearElemento("li", { texto: `${e.hora} · ${e.tipo}${e.estado ? " " + e.estado : ""} · ${e.mensaje}` }))
  );
  if (bitacora.length === 0) lista.append(crearElemento("li", { clase: "caos-vacia", texto: "Sin errores todavía" }));
}
document.addEventListener("bitacora:cambio", pintarBitacora);

document.body.append(panel);
pintarBitacora();
