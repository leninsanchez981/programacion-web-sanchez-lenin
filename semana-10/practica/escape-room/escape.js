// escape.js · Muestra los candados, corre las pruebas y controla la salida.
// ⚠️ No modifiques este archivo: arregla los archivos de la carpeta retos/.

import { PRUEBAS, correrPrueba, CODIGO_SALIDA } from "./pruebas.js";

const RETOS = [
  { titulo: "La promesa olvidada", reclamo: "El catálogo sale vacío y en la consola dice que algo no es una función.", pista: "fetch y .json() devuelven promesas. ¿Qué palabra espera a una promesa?" },
  { titulo: "El 404 silencioso", reclamo: "Abro un producto que no existe y la página muestra «undefined» en todo.", pista: "fetch no falla con un 404. ¿Qué propiedad de la respuesta dice si salió bien?" },
  { titulo: "El catch mudo", reclamo: "Cuando falla, la página no dice nada: ni error, ni mensaje, nada.", pista: "Un catch vacío esconde el problema. ¿Qué debería devolver?" },
  { titulo: "El cargando eterno", reclamo: "Si se cae el internet, el mensaje «Cargando…» se queda para siempre.", pista: "Hay un bloque que se ejecuta siempre, con éxito o con error." },
  { titulo: "La espera infinita", reclamo: "A veces la tienda se queda cargando minutos y nunca pasa nada.", pista: "AbortController + setTimeout + signal. Revisa servicio.js del carrito." },
];

const contenedor = document.querySelector("#candados");
const abiertos = document.querySelector("#abiertos");
const tiempo = document.querySelector("#tiempo");
const btnComprobar = document.querySelector("#btnComprobar");
let inicio = null;
let reloj = null;

function tarjeta(reto, i) {
  const art = document.createElement("article");
  art.className = "candado cerrado";
  art.id = `candado${i + 1}`;
  art.innerHTML = `
    <div class="candado-cabecera"><span class="icono">🔒</span><span class="numero">Candado ${i + 1}</span></div>
    <h3></h3>
    <p class="reclamo"></p>
    <p class="archivo">Arregla: <code>retos/reto${i + 1}.js</code></p>
    <details><summary>Ver pista</summary><p class="pista"></p></details>
    <p class="estado">Todavía cerrado</p>`;
  art.querySelector("h3").textContent = reto.titulo;
  art.querySelector(".reclamo").textContent = `«${reto.reclamo}»`;
  art.querySelector(".pista").textContent = reto.pista;
  return art;
}

contenedor.append(...RETOS.map(tarjeta));

function iniciarReloj() {
  if (reloj) return;
  inicio = Date.now();
  reloj = setInterval(() => {
    const s = Math.floor((Date.now() - inicio) / 1000);
    tiempo.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }, 1000);
}

btnComprobar.addEventListener("click", async () => {
  iniciarReloj();
  btnComprobar.disabled = true;
  btnComprobar.textContent = "Comprobando…";
  let total = 0;
  for (const prueba of PRUEBAS) {
    const art = document.querySelector(`#candado${prueba.numero}`);
    const estado = art.querySelector(".estado");
    const resultado = await correrPrueba(prueba);
    art.classList.toggle("abierto", resultado.paso);
    art.classList.toggle("cerrado", !resultado.paso);
    art.querySelector(".icono").textContent = resultado.paso ? "🔓" : "🔒";
    if (resultado.paso) {
      total++;
      estado.textContent = `Abierto · código: ${resultado.codigo}`;
    } else {
      estado.textContent = `Sigue cerrado: ${resultado.motivo}`;
    }
  }
  abiertos.textContent = `${total} / 5 candados`;
  btnComprobar.disabled = false;
  btnComprobar.textContent = "▶ Comprobar mis arreglos";
});

document.querySelector("#formSalida").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const escrito = document.querySelector("#codigoSalida").value.trim().toUpperCase().replace(/\s+/g, "");
  const salida = document.querySelector("#resultadoSalida");
  salida.hidden = false;
  if (escrito === CODIGO_SALIDA) {
    clearInterval(reloj);
    salida.className = "resultado-salida bien";
    salida.textContent = `🎉 ¡Escapaste! Tiempo: ${tiempo.textContent.replace("⏱ ", "")}. Toma una captura para tu README.`;
  } else {
    salida.className = "resultado-salida mal";
    salida.textContent = "🚫 Código incorrecto. Revisa el orden de los 5 códigos.";
  }
});
