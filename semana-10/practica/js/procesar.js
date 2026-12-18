const NOMBRES_CATEGORIA = {
  smartphones: "Celulares",
  laptops: "Laptops",
  tablets: "Tablets",
  "mobile-accessories": "Accesorios"
};

export function esProductoValido(p) {
  return (
    typeof p.title === "string" &&
    p.title.trim() !== "" &&
    Number.isFinite(p.price)
  );
}

export function adaptarProducto(p) {
  return {
    id: p.id,
    nombre: p.title,
    precio: p.price,
    categoria: NOMBRES_CATEGORIA[p.category] || p.category || "Otros",
    imagen: p.thumbnail ?? "",
    stock: p.stock ?? 0,
    calificacion: p.rating ?? 0
  };
}

export function obtenerCategorias(productos) {
  return [...new Set(productos.map(p => p.categoria))].sort();
}

export function ordenarProductos(productos, criterio) {
  const copia = [...productos];

  switch (criterio) {
    case "precio-asc":
      return copia.sort((a, b) => a.precio - b.precio);

    case "precio-desc":
      return copia.sort((a, b) => b.precio - a.precio);

    case "nombre":
      return copia.sort((a, b) => a.nombre.localeCompare(b.nombre));

    case "calificacion":
      return copia.sort((a, b) => b.calificacion - a.calificacion);

    default:
      return copia;
  }
}

export function calcularEstadisticas(productos) {
  if (productos.length === 0) {
    return {
      cantidad: 0,
      promedio: 0,
      menor: 0,
      mayor: 0,
      agotados: 0
    };
  }

  const total = productos.reduce((acumulado, p) => {
    return acumulado + p.precio;
  }, 0);

  return {
    cantidad: productos.length,
    promedio: total / productos.length,
    menor: Math.min(...productos.map(p => p.precio)),
    mayor: Math.max(...productos.map(p => p.precio)),
    agotados: productos.filter(p => p.stock === 0).length
  };
}
