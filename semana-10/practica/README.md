# Semana 10 – Carrito 10.0: Errores bajo control

## 1. Descripción

En esta práctica se desarrolló una versión mejorada del carrito de compras, implementando mecanismos para gestionar errores en las solicitudes a una API, controlar tiempos de espera y mostrar mensajes claros al usuario.

Se utilizó la API de DummyJSON para obtener productos tecnológicos de diferentes categorías.

## 2. Objetivos

- Identificar y controlar errores durante las solicitudes HTTP.
- Implementar límites de tiempo mediante `AbortController`.
- Aplicar reintentos automáticos para errores temporales.
- Registrar los errores en una bitácora.
- Mostrar estados de carga, error y catálogo vacío.

## 3. Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript ES Modules
- Fetch API
- AbortController
- DummyJSON API
- Visual Studio Code
- Live Server

## 4. Funcionalidades implementadas

- Consumo de productos desde DummyJSON.
- Manejo de errores de red, tiempo de espera y respuestas del servidor.
- Identificación de errores HTTP 4xx y 5xx.
- Validación de los datos recibidos.
- Reintentos automáticos para errores temporales.
- Registro de errores mediante una bitácora.
- Panel de pruebas Modo caos para simular diferentes fallos.
- Mensajes diferenciados para cada situación.

## 5. Pruebas realizadas

Se utilizaron los diferentes modos del panel Modo caos para comprobar el comportamiento de la aplicación:

- Sin conexión.
- API lenta.
- Error 404.
- Error 500.
- JSON dañado.
- Catálogo vacío.
- Error intermitente.
- Funcionamiento normal.

## 6. Escape Room de bugs

Se resolvieron los cinco retos propuestos:

1. La promesa olvidada: corrección del uso de `await`.
2. El 404 silencioso: validación de `respuesta.ok`.
3. El catch mudo: manejo y devolución del mensaje de error.
4. El cargando eterno: utilización de `finally`.
5. La espera infinita: implementación de `AbortController`.

Los cinco retos fueron comprobados correctamente y se consiguió desbloquear la salida del Escape Room.


## 7. Evidencias

A continuación, se presentan las principales evidencias de las pruebas realizadas durante el desarrollo de la práctica.

### 7.1. Manejo del error 404

Se comprobó que, ante una respuesta HTTP 404, la aplicación muestra un mensaje específico y no realiza reintentos automáticos.

![Prueba de error 404](evidencias/05_error_404_sin_reintento.png)

### 7.2. Manejo del error 500

Se verificó que, ante un error del servidor HTTP 500, la aplicación ejecuta los reintentos automáticos y registra los errores en la bitácora.

![Prueba de error 500](evidencias/06_error_500_con_reintentos.png)

### 7.3. Escape Room completado

Se resolvieron los cinco retos propuestos y se desbloqueó la salida del Escape Room.

![Escape Room completado](evidencias/16_escape_room_salida_desbloqueada.png)


## 8. Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo para investigar conceptos, comprender el manejo de errores en JavaScript, recibir orientación sobre el uso de Fetch API, AbortController y reintentos, así como resolver dudas durante el desarrollo.

La implementación, adaptación del código, ejecución de las pruebas y comprobación de los resultados fueron realizadas por el estudiante.

## 9. Conclusión

La práctica permitió fortalecer los conocimientos sobre el consumo de APIs y el manejo de errores en aplicaciones web. Se implementaron mecanismos para evitar esperas indefinidas, controlar respuestas incorrectas y ofrecer información clara al usuario. Además, mediante el Escape Room se reforzó la resolución de problemas relacionados con la programación asíncrona en JavaScript.