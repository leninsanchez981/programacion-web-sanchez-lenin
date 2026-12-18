// reto5.js · 🔒 Candado 5: "La espera infinita"

export async function pedirConLimite(url, ms) {
  const controlador = new AbortController();

  const temporizador = setTimeout(() => {
    controlador.abort();
  }, ms);

  try {
    const respuesta = await fetch(url, {
      signal: controlador.signal
    });

    return await respuesta.json();

  } finally {
    clearTimeout(temporizador);
  }
}
