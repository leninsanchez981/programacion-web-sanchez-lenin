# Tarea autónoma -- Semana 5

## Organización modular del código

**Asignatura:** Programación Web\
**Estudiante:** Lenin Mateo Sánchez Sumba

# Parte A. Investigación de buenas prácticas

## Introducción

La organización modular divide un programa en partes pequeñas con
responsabilidades definidas. En JavaScript, los módulos permiten
mantener cada archivo en su propio ámbito y compartir elementos mediante
`export` e `import` (MDN Web Docs, s. f.). Haverbeke (2024) explica que
una estructura clara facilita comprender cada parte del programa y
reduce el acoplamiento.

Los ejemplos se basan en los ejercicios compartidos: directorio de
contactos, tablero de tareas y aplicación de modo oscuro con preguntas
frecuentes.

## Ocho buenas prácticas

  ----------------------------------------------------------------------------------------------------------------------------------------------------------
  N.º            Práctica            Importancia       Antes: código original                            Después: propuesta
  -------------- ------------------- ----------------- ------------------------------------------------- ---------------------------------------------------
  1              Usar nombres        Facilita          En el tablero: `function render()`                `function renderizarTablero()`
                 descriptivos        comprender la                                                       
                                     intención del                                                       
                                     código.                                                             

  2              Separar             Cada función debe `render()` crea tarjetas, botones y actualiza     Separar en `crearTarjeta()`, `mostrarTareas()` y
                 responsabilidades   concentrarse en   contadores.                                       `actualizarContadores()`.
                                     una tarea.                                                          

  3              Evitar repetir      Reduce            El tablero repite                                 Crear `contarPorEstado(estado)` y reutilizarla para
                 lógica              duplicación y     `tareas.filter(t => t.estado === "...").length`   las tres columnas.
                                     errores.          para cada estado.                                 

  4              Separar datos de    Permite cambiar   En contactos, `contactos` y `mostrarContactos()`  Mover el arreglo a `datosContactos.js` y exportarlo
                 interfaz            datos sin alterar están en `app.js`.                                con `export const contactos = [...]`.
                                     la presentación.                                                    

  5              Encapsular eventos  Hace más sencillo En modo oscuro, el evento del botón contiene      Crear `cambiarTema()` y registrar
                                     localizar y       directamente toda la lógica del cambio de tema.   `btnTema.addEventListener("click", cambiarTema)`.
                                     mantener el                                                         
                                     comportamiento.                                                     

  6              Dividir el programa Agrupa código     El tablero original concentra estado, operaciones Separar en `estado.js`, `tareas.js`, `render.js` y
                 en módulos          relacionado y     y renderizado en `app.js`.                        `main.js`.
                                     facilita su                                                         
                                     mantenimiento.                                                      

  7              Usar importaciones  Hace visibles las Las funciones del tablero se utilizan dentro de   Exportar `agregarTarea()` desde `tareas.js` e
                 y exportaciones     dependencias      un único archivo.                                 importarla en `main.js`.
                 explícitas          entre archivos.                                                     

  8              Mantener            Evita ciclos y    En el archivo único no se distinguen dependencias `main.js` coordina; `render.js` utiliza estado y
                 dependencias en una reduce el         entre responsabilidades.                          operaciones; `tareas.js` utiliza `estado.js`.
                 dirección           acoplamiento.                                                       
  ----------------------------------------------------------------------------------------------------------------------------------------------------------

**Nota:** "Antes" describe el código original compartido. "Después"
presenta propuestas de refactorización, no modificaciones a los
ejercicios originales. La separación en cuatro archivos sí se implementó
en el tablero modular de la Parte C.

## Relación con los ejercicios

-   **Ejercicio 1 -- Directorio de contactos:** arreglo `contactos`,
    función `mostrarContactos()` y evento de búsqueda. Sirve para
    explicar separación de datos, filtrado y presentación.
-   **Ejercicio 2 -- Tablero de tareas:** arreglo `tareas`, función
    `render()`, operaciones para agregar, mover y eliminar, y
    contadores. Es el ejemplo principal de modularización.
-   **Ejercicio 3 -- Modo oscuro y preguntas frecuentes:** evento del
    botón de tema y eventos de las preguntas. Permite explicar la
    extracción de funciones y la claridad de responsabilidades.

## Conclusión

Las buenas prácticas hacen que el código sea más comprensible y sencillo
de modificar. Los ejercicios funcionan, pero pueden organizarse mejor
separando datos, operaciones, interfaz y punto de entrada. La
modularización del tablero demuestra cómo conservar las funcionalidades
distribuyendo el código en archivos con responsabilidades definidas.

# Parte B. Diseño modular de una aplicación web para biblioteca

## 1. Descripción

Se propone una aplicación web que permita buscar libros por título o
autor, prestar libros a estudiantes con un máximo de tres préstamos
activos por estudiante, registrar devoluciones, calcular multas de
\$0,25 por cada día de retraso y consultar préstamos activos y libros
disponibles. Este apartado es un diseño, no una implementación.

## 2. Estructura de carpetas

``` text
biblioteca-web/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── datos/
    │   ├── libros.js
    │   └── estudiantes.js
    ├── estado/
    │   └── prestamosEstado.js
    ├── servicios/
    │   ├── catalogo.js
    │   ├── prestamos.js
    │   └── multas.js
    ├── componentes/
    │   ├── tarjetaLibro.js
    │   └── filaPrestamo.js
    ├── vistas/
    │   ├── vistaCatalogo.js
    │   └── vistaPrestamos.js
    └── main.js
```

## 3. Módulos, responsabilidades e interfaces

  --------------------------------------------------------------------------------------------------------------
  Módulo                          Responsabilidad   Exporta                       Importa
  ------------------------------- ----------------- ----------------------------- ------------------------------
  `datos/libros.js`               Catálogo inicial  `libros`                      Ninguno
                                  de libros.                                      

  `datos/estudiantes.js`          Datos de          `estudiantes`                 Ninguno
                                  estudiantes.                                    

  `estado/prestamosEstado.js`     Lista de          `prestamos`                   Ninguno
                                  préstamos                                       
                                  registrados.                                    

  `servicios/catalogo.js`         Buscar por        `buscarLibros()`,             `libros`, `prestamos`
                                  título/autor y    `obtenerDisponibles()`        
                                  consultar                                       
                                  disponibilidad.                                 

  `servicios/multas.js`           Calcular días de  `calcularMulta()`             Ninguno
                                  retraso y valor                                 
                                  de multa.                                       

  `servicios/prestamos.js`        Validar máximo de `registrarPrestamo()`,        `libros`, `estudiantes`,
                                  tres libros,      `registrarDevolucion()`,      `prestamos`, `calcularMulta()`
                                  registrar         `obtenerPrestamosActivos()`   
                                  préstamos y                                     
                                  devoluciones.                                   

  `componentes/tarjetaLibro.js`   Construir tarjeta `crearTarjetaLibro()`         Ninguno
                                  visual de libro.                                

  `componentes/filaPrestamo.js`   Construir fila    `crearFilaPrestamo()`         Ninguno
                                  visual de                                       
                                  préstamo.                                       

  `vistas/vistaCatalogo.js`       Mostrar           `renderizarCatalogo()`        `buscarLibros()`,
                                  resultados del                                  `crearTarjetaLibro()`
                                  catálogo.                                       

  `vistas/vistaPrestamos.js`      Mostrar préstamos `renderizarPrestamos()`       `obtenerPrestamosActivos()`,
                                  activos.                                        `crearFilaPrestamo()`

  `main.js`                       Iniciar la        Ninguno (punto de entrada)    Vistas y servicios necesarios
                                  aplicación y                                    
                                  coordinar                                       
                                  formularios,                                    
                                  vistas y                                        
                                  acciones.                                       
  --------------------------------------------------------------------------------------------------------------

## 4. Diagrama de dependencias

Las flechas muestran qué módulo importa o utiliza a otro.

``` mermaid
flowchart TD
    MAIN["main.js"]
    VC["vistas/vistaCatalogo.js"]
    VP["vistas/vistaPrestamos.js"]
    CL["servicios/catalogo.js"]
    PR["servicios/prestamos.js"]
    MU["servicios/multas.js"]
    TL["componentes/tarjetaLibro.js"]
    FL["componentes/filaPrestamo.js"]
    LB["datos/libros.js"]
    ES["datos/estudiantes.js"]
    PE["estado/prestamosEstado.js"]

    MAIN --> VC
    MAIN --> VP
    MAIN --> PR
    VC --> CL
    VC --> TL
    VP --> PR
    VP --> FL
    CL --> LB
    CL --> PE
    PR --> LB
    PR --> ES
    PR --> PE
    PR --> MU
```

## 5. Reglas principales

-   **Máximo de préstamos:** antes de prestar, `registrarPrestamo()`
    consulta los préstamos activos del estudiante. Si ya tiene tres,
    rechaza la operación.
-   **Disponibilidad:** un libro prestado no debe aparecer como
    disponible. La consulta considera el catálogo y los préstamos
    activos.
-   **Multas:** `calcularMulta(fechaVencimiento, fechaDevolucion)`
    calcula los días de retraso. Si no hay retraso, la multa es cero; de
    lo contrario, multiplica los días por \$0,25.
-   **Devolución:** `registrarDevolucion()` registra la fecha real y
    permite calcular la multa.

## 6. Justificación de tres decisiones

### Decisión 1. Separar datos de lógica

`libros.js`, `estudiantes.js` y `prestamosEstado.js` mantienen la
información separada de las operaciones. Así se pueden actualizar los
datos sin modificar las reglas del catálogo o de los préstamos.

### Decisión 2. Centralizar reglas del negocio

El límite de tres libros, la disponibilidad y el cálculo de multas se
ubican en servicios. De esta forma, distintas vistas pueden utilizar las
mismas validaciones sin duplicar lógica.

### Decisión 3. Mantener dependencias en una dirección

`main.js` coordina vistas y servicios; las vistas usan servicios y
componentes; los servicios usan datos y estado. Los módulos de datos no
dependen de las vistas. Esto reduce acoplamiento y evita dependencias
circulares.

## Conclusión

La estructura propuesta divide la aplicación en datos, estado,
servicios, componentes y vistas. Cada archivo tiene una responsabilidad
y exporta lo que otros módulos necesitan. Esto facilita el mantenimiento
y permite ampliar el sistema sin concentrar toda la lógica en un solo
archivo.

# Declaración de uso de inteligencia artificial

Se utilizó ChatGPT como apoyo para organizar ideas, proponer ejemplos de
refactorización, elaborar una estructura modular y revisar la redacción.
Los ejemplos se basaron en los códigos compartidos por el estudiante. El
estudiante debe revisar el contenido, confirmar que representa su
trabajo y realizar los ajustes necesarios antes de entregar.

## Tabla de trazabilidad

  -----------------------------------------------------------------------
  Actividad               Apoyo recibido          Verificación del
                                                  estudiante
  ----------------------- ----------------------- -----------------------
  Buenas prácticas        Organización de ocho    Comparar cada práctica
                          prácticas de            con los códigos
                          legibilidad y           originales de los
                          modularización.         ejercicios 1, 2 y 3.

  Ejemplos antes/después  Propuestas de           Confirmar que los
                          refactorización de      ejemplos "Antes"
                          fragmentos de los       corresponden al código
                          ejercicios.             original y comprender
                                                  las propuestas.

  Diseño de biblioteca    Propuesta de carpetas,  Verificar búsqueda,
                          módulos,                máximo de tres
                          responsabilidades e     préstamos,
                          importaciones.          devoluciones, multas y
                                                  disponibilidad.

  Diagrama                Elaboración del         Comprobar que las
                          diagrama Mermaid.       flechas coinciden con
                                                  las importaciones de la
                                                  tabla.

  Redacción               Apoyo en estructura,    Leer y adaptar el
                          claridad y ortografía.  documento a las
                                                  indicaciones del
                                                  docente.
  -----------------------------------------------------------------------

# Referencias bibliográficas

Haverbeke, M. (2024). *Eloquent JavaScript* (4.ª ed.). No Starch Press.
https://eloquentjavascript.net/10_modules.html

MDN Web Docs. (s. f.). *JavaScript modules*. Mozilla.
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
