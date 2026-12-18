// reto4.js · 🔒 Candado 4: "El cargando eterno"

export async function conIndicador(tarea, ui) {
  ui.cargando = true;

  try {
    const resultado = await tarea();
    return resultado;
  } finally {
    ui.cargando = false;
  }
}
