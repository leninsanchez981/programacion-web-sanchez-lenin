export const bitacora = [];

export function registrarError(error) {
  const entrada = {
    hora: new Date().toLocaleTimeString("es-EC"),
    tipo: error.tipo || "desconocido",
    mensaje: error.message,
    estado: error.estado || 0,
  };

  bitacora.unshift(entrada);

  if (bitacora.length > 20) {
    bitacora.pop();
  }

  console.warn(
    `[${entrada.hora}] ${entrada.tipo}: ${entrada.mensaje}`
  );

  document.dispatchEvent(
    new CustomEvent("bitacora:cambio")
  );
}
