# Tarea 9 – Consumo y procesamiento de datos de una API

## Información general

- **Estudiante:** Lenin Mateo Sánchez Sumba
- **Asignatura:** Programación Web
- **Actividad:** Tarea autónoma 9
- **Proyecto:** Explorador de países de América
- **API:** REST Countries (formato de respuesta v3.1)

## Descripción del proyecto

Aplicación web desarrollada con HTML, CSS y JavaScript que consume información de países del continente americano mediante un servicio web. Los datos obtenidos se procesan y presentan dinámicamente en tarjetas, permitiendo consultar información, aplicar filtros y visualizar estadísticas.

## Funcionalidades implementadas

1. Consumo de datos mediante `fetch()` y `async/await`.
2. Adaptación de información utilizando `map()`.
3. Creación dinámica de tarjetas mediante `createElement()`.
4. Filtrado de países de Sudamérica mediante `filter()`.
5. Ordenamiento de los cinco países más poblados mediante `sort()`.
6. Cálculo de estadísticas mediante `reduce()`.
7. Manejo de estados de carga y errores de conexión.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- REST Countries
- Visual Studio Code
- Live Server

## Estructura del proyecto

```text
tarea/
├── ejercicios.html
├── README.md
├── css/
│   └── estilos.css
└── js/
    └── ejercicios.js
```

## Ejecución del proyecto

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar el archivo `ejercicios.html` mediante Live Server.
4. Verificar que exista conexión a Internet para consultar los datos.

## Pruebas realizadas

Se verificó la respuesta HTTP 200 del servicio, la carga de 56 países, la transformación de datos, el filtrado de Sudamérica, el Top 5, las estadísticas y el manejo de errores al simular una desconexión.

## Informe técnico

El informe técnico de la actividad se encontrará disponible en formato PDF en esta misma carpeta.

**Archivo:** `Sanchez_Lenin_S9.pdf`
