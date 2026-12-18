const MENSAJES = {
  red: {
    titulo: "Sin conexión",
    detalle: "Revisa tu conexión a internet e inténtalo nuevamente.",
    reintentar: true,
  },

  tiempo: {
    titulo: "La tienda está tardando demasiado",
    detalle: "El servidor no respondió a tiempo. Puedes intentarlo otra vez.",
    reintentar: true,
  },

  servidor: {
    titulo: "El servidor tiene un problema",
    detalle: "La tienda está experimentando dificultades. Inténtalo más tarde.",
    reintentar: true,
  },

  cliente: {
    titulo: "No encontramos el catálogo",
    detalle: "La solicitud no pudo completarse.",
    reintentar: false,
  },

  datos: {
    titulo: "Los datos llegaron dañados",
    detalle: "La información recibida no tiene el formato esperado.",
    reintentar: true,
  },

  desconocido: {
    titulo: "Ocurrió un error inesperado",
    detalle: "No pudimos cargar los productos.",
    reintentar: true,
  },
};

export function mensajeDe(error) {
  const mensaje = MENSAJES[error.tipo] || MENSAJES.desconocido;

  return {
    ...mensaje,
    detalle: error.estado
      ? `${mensaje.detalle} (Código: ${error.estado})`
      : mensaje.detalle,
  };
}
