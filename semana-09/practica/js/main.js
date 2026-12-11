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
import { adaptarProducto } from "./procesar.js";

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

async function iniciar() {
  renderCarga("cargando");

  try {
    const productosAPI = await obtenerProductosTech();

    const productos = productosAPI.map(adaptarProducto);

    cargarCatalogo(productos);
    renderCategorias();
    renderCarga("listo");
    render();

  } catch (error) {
    console.error("Error al cargar productos:", error);
    renderCarga("error", "No se pudieron cargar los productos. Comprueba tu conexión e inténtalo nuevamente.");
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

  mensaje.textContent = ` Pedido #${numero} confirmado por ${formatoDinero(total)}. ¡Gracias por tu compra!`;
  mensaje.hidden = false;

  render();
});

iniciar();
