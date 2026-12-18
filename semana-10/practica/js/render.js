import { catalogo } from "./datos.js";
import { estado } from "./estado.js";
import {
  formatoDinero,
  totalUnidades,
  calcularTotales
} from "./calculos.js";

import {
  TarjetaProducto,
  ItemCarrito,
  LineaResumen
} from "./componentes.js";

import {
  obtenerCategorias,
  ordenarProductos,
  calcularEstadisticas
} from "./procesar.js";

const contCatalogo = document.querySelector("#catalogo");
const sinResultados = document.querySelector("#sinResultados");
const listaCarrito = document.querySelector("#listaCarrito");
const carritoVacio = document.querySelector("#carritoVacio");
const resumen = document.querySelector("#resumen");
const btnConfirmar = document.querySelector("#btnConfirmar");
const btnVaciar = document.querySelector("#btnVaciar");
const badge = document.querySelector("#badge");

const selectorCategoria = document.querySelector("#categoria");
const selectorOrden = document.querySelector("#orden");
const estadisticas = document.querySelector("#estadisticas");
const estadoCarga = document.querySelector("#estadoCarga");
const btnReintentar = document.querySelector("#btnReintentar");

function productosVisibles() {
  const texto = estado.busqueda.toLowerCase();

  const filtrados = catalogo.filter((p) => {
    const coincideTexto = p.nombre.toLowerCase().includes(texto);
    const coincideCategoria =
      estado.categoria === "todas" ||
      p.categoria === estado.categoria;

    return coincideTexto && coincideCategoria;
  });

  return ordenarProductos(filtrados, estado.orden || "default");
}

export function renderCategorias() {
  const seleccionada = selectorCategoria.value || "todas";

  selectorCategoria.replaceChildren(
    new Option("Todas las categorías", "todas"),
    ...obtenerCategorias(catalogo).map(
      (categoria) => new Option(categoria, categoria)
    )
  );

  selectorCategoria.value = seleccionada;
}


const TEXTOS = {
  cargando: {
    icono: "⏳",
    titulo: "Cargando productos…",
    detalle: "Estamos pidiendo el catálogo a la API."
  },

  vacio: {
    icono: "📭",
    titulo: "No hay productos por ahora",
    detalle: "La tienda respondió, pero el catálogo está vacío."
  }
};

export function renderCarga(fase, info = {}) {
  const datos = {
    ...TEXTOS[fase],
    ...info
  };

  estadoCarga.className = `estado-carga ${fase}`;
  estadoCarga.hidden = fase === "listo";

  const puedeReintentar =
    fase === "vacio" ||
    (fase === "error" && datos.reintentar !== false);

  btnReintentar.hidden = !puedeReintentar;

  if (fase === "listo") return;

  estadoCarga.replaceChildren(
    document.createElement("span"),
    document.createElement("strong"),
    document.createElement("span")
  );

  const [icono, titulo, detalle] = estadoCarga.children;

  icono.className = "icono";
  icono.textContent = datos.icono || "⚠️";

  titulo.textContent = datos.titulo || "Ocurrió un error";

  detalle.className = "detalle";
  detalle.textContent = datos.detalle || "";
}

export function renderEstadisticas(productos = productosVisibles()) {
  const datos = calcularEstadisticas(productos);

  estadisticas.replaceChildren(
    LineaResumen("Productos", datos.cantidad),
    LineaResumen("Precio promedio", formatoDinero(datos.promedio)),
    LineaResumen("Precio menor", formatoDinero(datos.menor)),
    LineaResumen("Precio mayor", formatoDinero(datos.mayor)),
    LineaResumen("Agotados", datos.agotados)
  );
}

export function renderCatalogo() {
  const visibles = productosVisibles();

  contCatalogo.replaceChildren(
    ...visibles.map((p) =>
      TarjetaProducto(
        p,
        estado.carrito.some((i) => i.id === p.id)
      )
    )
  );

  sinResultados.hidden = visibles.length > 0;
  renderEstadisticas(visibles);
}

function renderCarrito() {
  listaCarrito.replaceChildren(...estado.carrito.map(ItemCarrito));

  const vacio = estado.carrito.length === 0;

  carritoVacio.hidden = !vacio;
  btnConfirmar.disabled = vacio;
  btnVaciar.disabled = vacio;
}

export function renderResumen() {
  const t = calcularTotales(estado.carrito, estado.envio);

  resumen.replaceChildren(
    LineaResumen(
      `Subtotal (${totalUnidades(estado.carrito)} u.)`,
      formatoDinero(t.subtotal)
    ),
    LineaResumen(
      "Descuento",
      t.descuento > 0
        ? `- ${formatoDinero(t.descuento)}`
        : "No aplica",
      "descuento"
    ),
    LineaResumen("Envío", formatoDinero(t.envio)),
    LineaResumen("IVA (15 %)", formatoDinero(t.iva)),
    LineaResumen("Total", formatoDinero(t.total), "total")
  );
}

function renderBadge() {
  const nuevo = String(totalUnidades(estado.carrito));

  if (badge.textContent !== nuevo) {
    badge.textContent = nuevo;
    badge.classList.remove("pulso");
    void badge.offsetWidth;
    badge.classList.add("pulso");
  }
}

export function render() {
  renderCatalogo();
  renderCarrito();
  renderResumen();
  renderBadge();
}
