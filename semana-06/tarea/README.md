# Semana 6 -- ¿Cómo viaja una página web? Investigación y esquema del protocolo HTTP

**Estudiante:** Lenin Mateo Sánchez Sumba\
**Asignatura:** Programación Web\
**Actividad:** Investigación y esquema del protocolo HTTP

## 1. Objetivo

Explicar cómo funciona el protocolo HTTP y representar la comunicación
entre un cliente y un servidor. La actividad utiliza como ejemplo la
solicitud del archivo `data/productos.json` del carrito web desarrollado
en la práctica.

## 2. Diagrama de comunicación HTTP

El siguiente esquema representa la resolución del dominio mediante DNS,
el envío de una petición HTTP y la respuesta del servidor.

![Esquema de comunicación HTTP](esquema.png)

## 3. Evidencia de una petición HTTP en un sitio real

Se inspeccionó la página de MDN Web Docs mediante las herramientas de
desarrollador del navegador, en la pestaña **Network**. Se seleccionó la
solicitud del documento `es/?utm_source=chatgpt.com`.

Datos observados:

-   **URL solicitada:**
    `https://developer.mozilla.org/es/?utm_source=chatgpt.com`
-   **Método:** `GET`
-   **Código de estado:** `304 Not Modified`
-   **Tipo:** `document`

El código `304 Not Modified` indica que el recurso no ha cambiado
respecto de la versión que el navegador tiene almacenada y que puede
reutilizarse la copia en caché.

### Captura de Network y Headers

![Evidencia de encabezados HTTP en MDN](evidencia-headers-mdn.png)

### Análisis de cinco encabezados de respuesta

Los siguientes encabezados y valores se observaron en la sección
**Response Headers** de la solicitud seleccionada:

  --------------------------------------------------------------------------------------
  Encabezado              Valor observado                        Explicación
  ----------------------- -------------------------------------- -----------------------
  `Cache-Control`         `public, max-age=3600`                 Indica las reglas de
                                                                 almacenamiento en
                                                                 caché. `public` permite
                                                                 que cachés compartidas
                                                                 almacenen la respuesta
                                                                 y `max-age=3600`
                                                                 establece un tiempo de
                                                                 frescura de 3600
                                                                 segundos.

  `Date`                  `Tue, 24 Nov 2026 03:15:26 GMT`        Indica la fecha y hora
                                                                 en que se generó la
                                                                 respuesta HTTP.

  `ETag`                  `"c87fd6a95cb4f57b5cc791ee3f43a283"`   Es un identificador de
                                                                 la versión del recurso.
                                                                 Puede utilizarse para
                                                                 comprobar si el
                                                                 contenido cambió.

  `Expires`               `Tue, 24 Nov 2026 04:14:08 GMT`        Indica la fecha y hora
                                                                 después de la cual la
                                                                 respuesta almacenada se
                                                                 considera caducada.

  `Vary`                  `Accept-Encoding`                      Indica que la
                                                                 representación de la
                                                                 respuesta puede variar
                                                                 según el valor de
                                                                 `Accept-Encoding`
                                                                 enviado por el cliente.
  --------------------------------------------------------------------------------------

También se observó el encabezado `Via: 1.1 varnish`, que informa que la
respuesta pasó por un intermediario o caché identificado como Varnish.

## 4. Relación con la práctica

En la práctica del carrito web se realizaron solicitudes al archivo
`data/productos.json`. La solicitud `GET` devolvió `200 OK` y el tipo de
contenido `application/json`. También se probó el método `HEAD`, que
devolvió `200 OK` sin cuerpo de respuesta. Al solicitar un archivo
inexistente (`data/ofertas.json`), el servidor devolvió `404 Not Found`.

Estos resultados permitieron relacionar los conceptos investigados con
respuestas HTTP observadas directamente en el navegador.

## 5. Declaración de uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo para aclarar conceptos del
protocolo HTTP, organizar la explicación de los métodos y códigos de
estado, revisar la redacción y estructurar el documento. El estudiante
revisó el material y es responsable de verificar las fuentes y del
contenido presentado. La declaración y la tabla de trazabilidad
completas se encuentran en `investigacion.pdf`.

## 6. Archivos de la entrega

-   `investigacion_lmsanchez.pdf`: investigación, referencias bibliográficas,
    declaración de uso de IA y tabla de trazabilidad.
-   `esquema.png`: diagrama de comunicación HTTP.
-   `evidencia-headers-mdn.png`: captura de la solicitud real
    inspeccionada en Network.
-   `esquema_http_semana6.drawio`: archivo editable del diagrama
    (material complementario).
