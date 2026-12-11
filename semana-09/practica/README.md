# Semana 9 – Carrito 9.0: Productos desde una API

**Estudiante:** Lenin Mateo Sánchez Sumba  
**Asignatura:** Programación Web  
**Modalidad:** Trabajo en clase

## 1. Descripción del proyecto

La práctica consiste en desarrollar una tienda tecnológica denominada **Tienda Tech**, utilizando JavaScript modular y el consumo de una API externa para obtener productos de diferentes categorías.

La aplicación utiliza DummyJSON como fuente de datos para cargar productos tecnológicos y mostrarlos en un catálogo dinámico. Además, permite buscar productos, filtrarlos por categoría, ordenarlos según diferentes criterios y agregarlos a un carrito de compras.

También incorpora el cálculo automático de subtotales, descuentos, costos de envío e IVA, así como la confirmación de pedidos.

## 2. Objetivos

- Consumir datos de una API externa mediante solicitudes HTTP utilizando `fetch`.
- Procesar y adaptar los datos recibidos para utilizarlos en la aplicación.
- Implementar un catálogo dinámico de productos tecnológicos.
- Aplicar filtros de búsqueda, categoría y ordenamiento.
- Integrar el catálogo con el carrito de compras.
- Calcular automáticamente los valores de una compra.
- Gestionar los estados de carga y error durante la conexión con la API.

## 3. Estructura del proyecto

```text
semana-09/
└── practica/
    ├── index.html
    ├── README.md
    ├── css/
    │   └── styles.css
    └── js/
        ├── calculos.js
        ├── componentes.js
        ├── datos.js
        ├── dom.js
        ├── estado.js
        ├── main.js
        ├── procesar.js
        ├── render.js
        └── servicio.js
```

## 4. Consumo de la API

Para obtener los productos se utilizó **DummyJSON**, una API externa que proporciona información de productos mediante solicitudes HTTP.

Se consultaron las siguientes categorías:

| N.º | Categoría | Endpoint |
|---:|---|---|
| 1 | Smartphones | `/products/category/smartphones` |
| 2 | Laptops | `/products/category/laptops` |
| 3 | Tablets | `/products/category/tablets` |
| 4 | Accesorios móviles | `/products/category/mobile-accessories` |

Se seleccionaron los campos necesarios para la aplicación: título, precio, categoría, imagen, stock y calificación.

## 5. Organización de los módulos JavaScript

| Archivo | Responsabilidad |
|---|---|
| `datos.js` | Almacenar el catálogo de productos y definir el IVA. |
| `servicio.js` | Realizar las solicitudes HTTP a DummyJSON. |
| `procesar.js` | Adaptar productos, obtener categorías, ordenar y calcular estadísticas. |
| `componentes.js` | Crear las tarjetas de productos, elementos del carrito y líneas de resumen. |
| `render.js` | Actualizar visualmente el catálogo, las estadísticas y el carrito. |
| `main.js` | Coordinar la carga de datos y los eventos de la aplicación. |
| `calculos.js` | Calcular precios, descuentos, envío e IVA. |
| `estado.js` | Gestionar el estado del carrito y los pedidos. |
| `dom.js` | Crear elementos HTML mediante funciones reutilizables. |

## 6. Funcionalidades implementadas

La aplicación incorpora las siguientes funcionalidades:

- Carga de productos desde DummyJSON.
- Visualización de imágenes, precios, categorías, calificaciones y stock.
- Búsqueda de productos por nombre.
- Filtrado por categorías.
- Ordenamiento por precio, nombre y calificación.
- Visualización de estadísticas del catálogo.
- Agregar y quitar productos del carrito.
- Incrementar y disminuir las cantidades.
- Control de disponibilidad de productos agotados.
- Cálculo de subtotal, descuentos e IVA del 15 %.
- Selección del tipo de envío: retiro en el local, envío dentro de Cuenca y envío nacional.
- Confirmación de pedidos.
- Mensajes de carga y errores con opción para reintentar la conexión.

## 7. Pruebas realizadas

Se realizaron pruebas funcionales para verificar el comportamiento de la aplicación.

| N.º | Prueba | Resultado |
|---:|---|---|
| 1 | Carga de productos desde la API | Correcto |
| 2 | Agregar productos al carrito | Correcto |
| 3 | Incrementar cantidades y actualizar totales | Correcto |
| 4 | Calcular el costo de envío dentro de Cuenca | Correcto |
| 5 | Vaciar el carrito | Correcto |
| 6 | Buscar productos por nombre | Correcto |
| 7 | Filtrar productos por categoría | Correcto |
| 8 | Ordenar productos por precio | Correcto |
| 9 | Confirmar un pedido | Correcto |
| 10 | Verificar solicitudes en Network | Correcto |

## 8. Verificación de solicitudes HTTP

Mediante las herramientas de desarrollador del navegador, específicamente la pestaña **Network**, se verificó el consumo de la API.

Se realizaron cuatro solicitudes Fetch correspondientes a las categorías de productos utilizadas:

- Smartphones.
- Laptops.
- Tablets.
- Mobile Accessories.

Las cuatro solicitudes devolvieron el código de estado HTTP **200**, confirmando que las respuestas fueron recibidas correctamente.

## 9. Evidencias

Las capturas de pantalla del funcionamiento de la aplicación se encuentran en la carpeta `evidencias`.

Se incluyen evidencias de:

1. Catálogo de productos y estadísticas.
2. Productos agregados al carrito.
3. Actualización de cantidades y valores.
4. Cálculo del envío dentro de Cuenca.
5. Carrito vacío.
6. Búsqueda de productos.
7. Filtrado por categoría.
8. Ordenamiento por precio.
9. Confirmación de pedidos.
10. Solicitudes HTTP en la pestaña Network.

## 10. Herramientas utilizadas

- HTML5.
- CSS3.
- JavaScript (ES Modules).
- Visual Studio Code.
- Live Server.
- Git y GitHub.
- DummyJSON.
- Herramientas de desarrollador del navegador.
- ChatGPT como herramienta de apoyo.

## 11. Declaración de uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el desarrollo de la práctica, principalmente para comprender el consumo de APIs, organizar los módulos JavaScript, revisar el código e identificar posibles errores.

La implementación, ejecución y verificación del funcionamiento de la aplicación se realizaron mediante las pruebas correspondientes.

---

**Autor:** Lenin Mateo Sánchez Sumba
