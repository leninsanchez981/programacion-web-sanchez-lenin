const URL_BASE = "https://dummyjson.com";

const CATEGORIAS_TECH = [
  "smartphones",
  "laptops",
  "tablets",
  "mobile-accessories"
];

const CAMPOS = "title,price,category,thumbnail,stock,rating";
const TIEMPO_LIMITE = 6000;
const MAX_REINTENTOS = 2;

export class ErrorApi extends Error {
  constructor(message, tipo = "desconocido", estado = 0) {
    super(message);
    this.name = "ErrorApi";
    this.tipo = tipo;
    this.estado = estado;
  }
}

async function pedirConTiempo(url) {
  const controlador = new AbortController();

  const temporizador = setTimeout(() => {
    controlador.abort();
  }, TIEMPO_LIMITE);

  try {
    return await fetch(url, {
      signal: controlador.signal
    });
  } finally {
    clearTimeout(temporizador);
  }
}

async function pedirJson(url) {
  let respuesta;

  try {
    respuesta = await pedirConTiempo(url);
  } catch (error) {
    if (error.name === "AbortError") {
      throw new ErrorApi(
        "La solicitud superó el tiempo límite",
        "tiempo"
      );
    }

    throw new ErrorApi(
      "No se pudo conectar con el servidor",
      "red"
    );
  }

  if (!respuesta.ok) {
    if (respuesta.status >= 500) {
      throw new ErrorApi(
        "El servidor tiene un problema",
        "servidor",
        respuesta.status
      );
    }

    throw new ErrorApi(
      "No encontramos el catálogo",
      "cliente",
      respuesta.status
    );
  }

  try {
    return await respuesta.json();
  } catch {
    throw new ErrorApi(
      "Los datos llegaron dañados",
      "datos",
      respuesta.status
    );
  }
}

async function conReintentos(url, alReintentar) {
  let intento = 0;

  while (true) {
    try {
      return await pedirJson(url);
    } catch (error) {
      const sePuedeReintentar = [
        "red",
        "tiempo",
        "servidor"
      ].includes(error.tipo);

      if (!sePuedeReintentar || intento >= MAX_REINTENTOS) {
        throw error;
      }

      intento++;

      if (typeof alReintentar === "function") {
        alReintentar(error, intento);
      }

      await new Promise(resolve =>
        setTimeout(resolve, intento * 1000)
      );
    }
  }
}

async function obtenerPorCategoria(categoria, alReintentar) {
  const url = `${URL_BASE}/products/category/${categoria}?select=${CAMPOS}`;

  const datos = await conReintentos(url, alReintentar);

  if (!Array.isArray(datos.products)) {
    throw new ErrorApi(
      "Los datos llegaron dañados",
      "datos"
    );
  }

  return datos.products;
}

export async function obtenerProductosTech(alReintentar) {
  const productos = [];

  for (const categoria of CATEGORIAS_TECH) {
    const resultados = await obtenerPorCategoria(
      categoria,
      alReintentar
    );

    productos.push(...resultados);
  }

  return productos;
}
