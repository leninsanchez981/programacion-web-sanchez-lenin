const URL_BASE = "https://dummyjson.com";

const CATEGORIAS_TECH = [
  "smartphones",
  "laptops",
  "tablets",
  "mobile-accessories"
];

const CAMPOS = "title,price,category,thumbnail,stock,rating";

async function obtenerPorCategoria(categoria) {
  const url = `${URL_BASE}/products/category/${categoria}?select=${CAMPOS}`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`Error al obtener la categoría: ${categoria}`);
  }

  const datos = await respuesta.json();

  return datos.products;
}

export async function obtenerProductosTech() {
  const productos = [];

  for (const categoria of CATEGORIAS_TECH) {
    const resultados = await obtenerPorCategoria(categoria);
    productos.push(...resultados);
  }

  return productos;
}
