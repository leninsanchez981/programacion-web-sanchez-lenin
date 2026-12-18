// reto3.js · 🔒 Candado 3: "El catch mudo"

export async function cargarSeguro(tarea) {
  try {
    const datos = await tarea();

    return {
      ok: true,
      datos
    };

  } catch (error) {
    return {
      ok: false,
      mensaje: error.message
    };
  }
}

