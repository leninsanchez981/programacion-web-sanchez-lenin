
# Semana 8 – Carrito 8.0: API Tienda Tech

**Estudiante:** Lenin Mateo Sánchez Sumba  
**Asignatura:** Programación Web  
**Modalidad:** Trabajo en clase

## 1. Descripción del proyecto

La práctica consiste en diseñar y documentar una API REST para una tienda tecnológica denominada Tienda Tech. Se describen diez casos de uso relacionados con la consulta, búsqueda, filtrado, creación, actualización y eliminación de productos, además de la gestión de pedidos.

Se desarrolló una página web de documentación utilizando HTML, CSS y JavaScript modular. También se realizaron pruebas de los endpoints mediante la API de prueba DummyJSON para comprobar sus respuestas HTTP.

## 2. Objetivos

- Identificar los recursos y operaciones de una API REST.
- Definir los métodos HTTP y las rutas correspondientes a cada caso.
- Documentar los endpoints mediante JavaScript.
- Implementar filtros para organizar la documentación.
- Realizar solicitudes HTTP a DummyJSON y analizar sus respuestas.

## 3. Estructura del proyecto

```text
semana-08/
└── practica/
    ├── api.html
    ├── index.html
    ├── README.md
    ├── css/
    │   ├── api.css
    │   └── styles.css
    └── js/
        ├── api.js
        ├── dom.js
        └── endpoints.js
```

## 4. Recursos y endpoints documentados

| N.º | Recurso | Operación | Método HTTP | Ruta |
|---:|---|---|---|---|
| 1 | Productos | Listar productos | GET | `/productos` |
| 2 | Productos | Consultar producto por ID | GET | `/productos/{id}` |
| 3 | Productos | Buscar productos por texto | GET | `/productos?buscar={texto}` |
| 4 | Productos | Filtrar por categoría | GET | `/productos?categoria={nombre}` |
| 5 | Categorías | Listar categorías | GET | `/categorias` |
| 6 | Productos | Crear producto | POST | `/productos` |
| 7 | Productos | Actualizar producto | PATCH | `/productos/{id}` |
| 8 | Productos | Eliminar producto | DELETE | `/productos/{id}` |
| 9 | Pedidos | Crear pedido | POST | `/pedidos` |
| 10 | Pedidos | Consultar pedido por ID | GET | `/pedidos/{id}` |

## 5. Pruebas realizadas con DummyJSON

Para comprobar el funcionamiento de las operaciones se utilizó DummyJSON como API de prueba.

| N.º | Método | Endpoint equivalente | Resultado HTTP |
|---:|---|---|---|
| 1 | GET | `/products?limit=5&select=title,price,category` | 200 |
| 2 | GET | `/products/1` | 200 |
| 3 | GET | `/products/search?q=phone&select=title,price` | 200 |
| 4 | GET | `/products/category/laptops?select=title,price` | 200 |
| 5 | GET | `/products/category-list` | 200 |
| 6 | POST | `/products/add` | 201 |
| 7 | PATCH | `/products/1` | 200 |
| 8 | DELETE | `/products/1` | 200 |
| 9 | POST | `/carts/add` | 201 |
| 10 | GET | `/carts/1` | 200 |

**Observación:** DummyJSON permitió comprobar las respuestas de las operaciones. Las modificaciones y eliminaciones son simuladas por esta API; en la prueba DELETE se recibió HTTP 200, aunque la respuesta visible no permitió confirmar el campo `isDeleted`.

## 6. Filtros de documentación

La página permite organizar los endpoints mediante cuatro filtros:

- Todos: muestra los 10 endpoints.
- Productos: muestra los 7 endpoints relacionados con productos.
- Categorías: muestra el endpoint de consulta de categorías.
- Pedidos: muestra los 2 endpoints relacionados con pedidos.

## 7. Diferencia entre la API diseñada y DummyJSON

La API diseñada para Tienda Tech utiliza recursos y rutas en español, como `/productos`, `/categorias` y `/pedidos`, mientras que DummyJSON utiliza rutas en inglés, como `/products`, `/products/category-list` y `/carts`.

Además, DummyJSON se utilizó como servicio externo para realizar pruebas y verificar las respuestas HTTP, no como implementación real de la API de Tienda Tech.

## 8. Evidencias

Las capturas de pantalla del funcionamiento de la práctica se encuentran en la carpeta de evidencias.

- Captura 1: Página de documentación de la API.
- Captura 2: Filtro de endpoints de pedidos.
- Captura 3: Solicitudes HTTP en la pestaña Network del navegador.

## 9. Herramientas utilizadas

- HTML5.
- CSS3.
- JavaScript (ES Modules).
- Visual Studio Code.
- Live Server.
- Git y GitHub.
- DummyJSON.
- Herramientas de desarrollador del navegador.
- ChatGPT como apoyo para comprender, desarrollar y revisar el código.

## 10. Declaración de uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el desarrollo de la práctica, principalmente para comprender los conceptos de API REST, organizar la documentación de los endpoints, orientar la implementación del código y revisar posibles errores. realize la implementación, las pruebas y la verificación del funcionamiento del proyecto.

---

**Autor:** Lenin Mateo Sánchez Sumba
