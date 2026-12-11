import { buscarProducto } from "./calculos.js";

export const estado = {
  carrito: [],
  busqueda: "",
  categoria: "todas",
  orden: "default",
  envio: "retiro",
  pedidos: 0,
};

export function agregar(id) {
  const producto = buscarProducto(id);
  if (!producto) return;

  const item = estado.carrito.find((i) => i.id === id);

  if (item) {
    if (item.cantidad < producto.stock) {
      item.cantidad++;
    }
  } else if (producto.stock > 0) {
    estado.carrito.push({ id, cantidad: 1 });
  }
}

export function quitar(id) {
  estado.carrito = estado.carrito.filter((i) => i.id !== id);
}

export function cambiarCantidad(id, cambio) {
  const item = estado.carrito.find((i) => i.id === id);
  const producto = buscarProducto(id);

  if (!item || !producto) return;

  const nuevaCantidad = item.cantidad + cambio;

  if (nuevaCantidad <= 0) {
    quitar(id);
  } else if (nuevaCantidad <= producto.stock) {
    item.cantidad = nuevaCantidad;
  }
}

export function vaciar() {
  estado.carrito = [];
}

export function registrarPedido() {
  estado.pedidos++;
  vaciar();
  return String(estado.pedidos).padStart(3, "0");
}
