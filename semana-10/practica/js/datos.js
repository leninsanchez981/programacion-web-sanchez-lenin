export const IVA = 0.15;

export const catalogo = [];

export function cargarCatalogo(productos) {
  catalogo.splice(0, catalogo.length, ...productos);
}