# Carrito 6.0 · Laboratorio HTTP

## 1. Objetivo

Analizar la comunicación entre el cliente y el servidor mediante las herramientas de desarrollo del navegador, identificando solicitudes HTTP, códigos de estado, recursos, errores y protocolos de comunicación.

## 2. Desarrollo de los casos

### Caso 1. Carga normal del carrito

Se abrió el carrito mediante Live Server y se inspeccionaron las solicitudes en la pestaña Network.

**Resultados:**
- 9 recursos correspondientes al proyecto: 1 archivo HTML, 1 archivo CSS y 7 módulos JavaScript.
- Los recursos del proyecto respondieron con código HTTP 200.
- Se observaron 11 solicitudes en total, incluyendo una conexión WebSocket (101) y una solicitud de favicon (404).

**Análisis:**

El navegador solicita primero `index.html` porque necesita interpretar la estructura de la página. Después carga los archivos CSS y JavaScript. `main.js` aparece antes que `calculos.js` porque es el módulo principal que inicia la aplicación e importa sus dependencias.

**Evidencia:** `01-caso1-network-carrito.png`

### Caso 2. Recarga normal y recarga forzada

Se comparó la recarga normal mediante F5 con la recarga forzada mediante Ctrl + Shift + R.

**Resultados:**
- En ambas pruebas los recursos del proyecto respondieron con código 200.
- No se observaron respuestas 304 en las capturas realizadas.

**Análisis:**

La recarga normal puede reutilizar recursos almacenados en caché. La recarga forzada solicita nuevamente los recursos al servidor. El código 304 (Not Modified) indica que un recurso almacenado en caché no necesita descargarse nuevamente porque no ha cambiado. En esta práctica no se observó dicho código.

**Evidencia:** `02-caso2-recarga-forzada`

### Caso 3. Error al importar un módulo

Se modificó temporalmente la ruta de importación de `calculos.js` por `calculo.js`, utilizando un nombre incorrecto.

**Resultados:**
- El navegador generó un error 404 al buscar el módulo.
- El carrito no pudo cargar correctamente sus funcionalidades.
- Después se restauró la ruta original `./calculos.js` y se comprobó que el carrito volviera a funcionar.

**Análisis:**

El error 404 indica que el servidor no encontró el archivo solicitado. Como consecuencia, el navegador no pudo cargar el módulo necesario para ejecutar correctamente la aplicación.

**Evidencia:** `03-caso3-error-404-modulo`

### Caso 4. Apertura mediante file://

Se abrió directamente el archivo `index.html` desde el explorador de Windows, sin utilizar Live Server.

**Resultados:**
- La estructura HTML y los estilos CSS se visualizaron.
- Los módulos JavaScript no se cargaron correctamente.
- En la consola se observó un error `ERR_FAILED` al intentar cargar `main.js`.

**Análisis:**

Al abrir el archivo mediante `file://`, la página no utiliza un servidor HTTP. Los navegadores restringen la carga de módulos JavaScript desde archivos locales por motivos de seguridad. Por ello, se recomienda utilizar un servidor local como Live Server durante el desarrollo.

**Evidencia:** `04-caso4-apertura-file-cors`

### Caso 5. Laboratorio HTTP

Se realizaron pruebas utilizando los métodos GET y HEAD desde el laboratorio HTTP.

**Resultados:**

| Prueba | Estado | Tipo de contenido | Tamaño | Tiempo |
|---|---:|---|---:|---:|
| GET productos.json | 200 | application/json | 911 bytes | 34 ms |
| GET ofertas.json | 404 | text/html | 175 bytes | 9 ms |
| HEAD productos.json | 200 | application/json | 0 bytes | 10 ms |
| GET index.html | 200 | text/html | 3585 bytes | 11 ms |
| GET styles.css | 200 | text/css | 5432 bytes | 10 ms |

**Análisis:**

El método GET permite solicitar y recibir el contenido de un recurso. El método HEAD devuelve información de los encabezados, pero no incluye el cuerpo de la respuesta. El código 404 indica que el recurso solicitado no existe en la ubicación indicada.

**Evidencias:**
- `01-get-productos-200.png`
- `02-get-ofertas-404.png`
- `03-head-productos-200.png`
- `04-get-index-200.png`
- `05-get-styles-200.png`

### Caso 6. Análisis de un sitio HTTPS real

Se inspeccionó el sitio web de MDN mediante las herramientas de desarrollo del navegador, utilizando la pestaña Network.

**Resultados:**
- Sitio analizado: https://developer.mozilla.org/
- Conexión segura: HTTPS.
- Protocolo observado: HTTP/2 (`h2`).
- Solicitudes registradas: 73.
- Datos transferidos: 402 kB.
- Recursos cargados: 778 kB.
- Redirecciones observadas: no se encontraron respuestas 301, 302 ni 307 en las solicitudes registradas.

**Análisis:**

La conexión HTTPS permite transmitir información de manera cifrada. Se identificó el protocolo HTTP/2, representado como `h2`, utilizado para la comunicación entre el navegador y el servidor. También se revisaron los códigos de estado para identificar posibles redirecciones.

**Evidencias:**
- `06-caso6-mdn-network-https`
- `07-caso6-mdn-protocol-http2`
- `08-caso6-filtro-301`
- `09-caso6-filtro-302`
- `10-caso6-filtro-307`

## 3. Conclusiones

- Las herramientas de desarrollo del navegador permiten observar y analizar la comunicación entre el cliente y el servidor.
- Los códigos HTTP permiten identificar respuestas exitosas, recursos no encontrados y otros resultados de las solicitudes.
- La carga de módulos JavaScript depende de las rutas de importación y de que los recursos estén disponibles.
- El uso de un servidor local facilita el desarrollo y evita las restricciones que aparecen al abrir directamente archivos mediante `file://`.
- HTTPS y HTTP/2 contribuyen a una comunicación web segura y eficiente.

## 4. Declaración de uso de inteligencia artificial

Se utilizó inteligencia artificial como herramienta de apoyo para organizar la documentación, revisar la redacción y comprender algunos conceptos relacionados con HTTP. Las pruebas, ejecuciones y capturas de pantalla fueron realizadas durante el desarrollo de la práctica.
