import "./caos.js";

import {
  estado,
  agregar,
  quitar,
  cambiarCantidad,
  vaciar,
  registrarPedido
} from "./estado.js";

import { calcularTotales, formatoDinero } from "./calculos.js";
import { cargarCatalogo } from "./datos.js";
import { obtenerProductosTech } from "./servicio.js";
import { adaptarProducto, esProductoValido } from "./procesar.js";
import { registrarError } from "./bitacora.js";
import { mensajeDe } from "./mensajes.js";

import {
  render,
  renderCatalogo,
  renderResumen,
  renderCategorias,
  renderCarga
} from "./render.js";

const inputBuscar = document.querySelector("#buscar");
const selectCategoria = document.querySelector("#categoria");
const selectOrden = document.querySelector("#orden");
const contCatalogo = document.querySelector("#catalogo");
const listaCarrito = document.querySelector("#listaCarrito");
const selectEnvio = document.querySelector("#envio");
const btnVaciar = document.querySelector("#btnVaciar");
const btnConfirmar = document.querySelector("#btnConfirmar");
const btnReintentar = document.querySelector("#btnReintentar");
const mensaje = document.querySelector("#mensaje");

let cargando = false;

async function iniciar() {
  if (cargando) return;

  cargando = true;
  btnReintentar.disabled = true;

  renderCarga("cargando");

  try {
    const productosAPI = await obtenerProductosTech(
      (error, intento) => {
        registrarError(error);

        console.warn(
          `Reintento ${intento}: ${error.message}`
        );

        renderCarga("cargando", {
          titulo: "Intentando conectar nuevamente…",
          detalle: `Reintento ${intento} de 2`
        });
      }
    );

    const productosValidos = productosAPI.filter(esProductoValido);
    const productos = productosValidos.map(adaptarProducto);

    cargarCatalogo(productos);
    renderCategorias();

    renderCarga(
      productos.length === 0 ? "vacio" : "listo"
    );

    render();

  } catch (error) {
    console.error("Error al cargar productos:", error);

    registrarError(error);

    const info = mensajeDe(error);

    renderCarga("error", info);
  } finally {
    cargando = false;
    btnReintentar.disabled = false;
  }
}

inputBuscar.addEventListener("input", () => {
  estado.busqueda = inputBuscar.value.trim();
  renderCatalogo();
});

selectCategoria.addEventListener("change", () => {
  estado.categoria = selectCategoria.value;
  renderCatalogo();
});

selectOrden.addEventListener("change", () => {
  estado.orden = selectOrden.value;
  renderCatalogo();
});

btnReintentar.addEventListener("click", iniciar);

document.addEventListener("caos:recargar", iniciar);

contCatalogo.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button");

  if (!boton || boton.disabled) return;

  const tarjeta = boton.closest(".producto");
  if (!tarjeta) return;

  agregar(Number(tarjeta.dataset.id));

  mensaje.hidden = true;
  render();
});

listaCarrito.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button");
  if (!boton) return;

  const id = Number(boton.closest(".item").dataset.id);
  const accion = boton.dataset.accion;

  if (accion === "mas") cambiarCantidad(id, 1);
  if (accion === "menos") cambiarCantidad(id, -1);
  if (accion === "quitar") quitar(id);

  render();
});

selectEnvio.addEventListener("change", () => {
  estado.envio = selectEnvio.value;
  renderResumen();
});

btnVaciar.addEventListener("click", () => {
  vaciar();
  render();
});

btnConfirmar.addEventListener("click", () => {
  const total = calcularTotales(estado.carrito, estado.envio).total;
  const numero = registrarPedido();

  mensaje.textContent = `Pedido #${numero} confirmado por ${formatoDinero(total)}. ¡Gracias por tu compra!`;
  mensaje.hidden = false;

  render();
});

iniciar();
