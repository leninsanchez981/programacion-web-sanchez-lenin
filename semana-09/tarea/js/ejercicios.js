const URL_API = "https://pw-d20261017a29.plainwork-apps.workers.dev/v3.1/region/americas?fields=name,capital,population,area,subregion";

const estado = document.getElementById("estado");
const contenedorPaises = document.getElementById("paises");
const resumen = document.getElementById("resumen");
const top5 = document.getElementById("top5");

let paises = [];

// EJERCICIO 1
async function obtenerPaises() {
    estado.textContent = "Cargando países...";

    try {
        const respuesta = await fetch(URL_API);

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        const datos = await respuesta.json();

        console.log("Datos originales de la API:", datos);

        procesarPaises(datos);

    } catch (error) {
        console.error("Error al obtener países:", error);

        estado.textContent =
            "No se pudieron cargar los países. Verifica tu conexión e inténtalo nuevamente.";
    }
}

// EJERCICIO 2
function procesarPaises(datos) {
    paises = datos.map(pais => ({
        nombre: pais.name.common,
        capital: pais.capital ? pais.capital[0] : "No disponible",
        poblacion: pais.population,
        superficie: pais.area,
        subregion: pais.subregion
    }));

    console.log("Datos adaptados:", paises);

    mostrarPaises(paises);
    mostrarTop5();
    mostrarResumen();
}

// EJERCICIO 3
function mostrarPaises(lista) {
    contenedorPaises.innerHTML = "";

    if (lista.length === 0) {
        contenedorPaises.textContent = "No se encontraron países.";
        return;
    }

    lista.forEach(pais => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        const nombre = document.createElement("h3");
        nombre.textContent = pais.nombre;

        const capital = document.createElement("p");
        capital.textContent = "Capital: " + pais.capital;

        const poblacion = document.createElement("p");
        poblacion.textContent =
            "Población: " + pais.poblacion.toLocaleString("es-EC");

        const superficie = document.createElement("p");
        superficie.textContent =
            "Superficie: " +
            pais.superficie.toLocaleString("es-EC") + " km²";

        tarjeta.append(nombre, capital, poblacion, superficie);
        contenedorPaises.appendChild(tarjeta);
    });

    estado.textContent = "Se encontraron " + lista.length + " países.";
}

// EJERCICIO 4
function filtrarSudamerica() {
    const resultado = paises.filter(pais =>
        pais.subregion === "South America"
    );

    mostrarPaises(resultado);
}

// EJERCICIO 5
function mostrarTop5() {
    const resultado = [...paises]
        .sort((a, b) => b.poblacion - a.poblacion)
        .slice(0, 5);

    top5.innerHTML = "<h2>Top 5 países más poblados</h2>";

    resultado.forEach((pais, indice) => {
        const elemento = document.createElement("p");

        elemento.textContent =
            (indice + 1) + ". " + pais.nombre +
            " - " + pais.poblacion.toLocaleString("es-EC") +
            " habitantes";

        top5.appendChild(elemento);
    });
}

// EJERCICIO 6
function mostrarResumen() {
    const poblacionTotal = paises.reduce(
        (total, pais) => total + pais.poblacion, 0
    );

    const superficieTotal = paises.reduce(
        (total, pais) => total + pais.superficie, 0
    );

    resumen.innerHTML = `
        <h2>Resumen de América</h2>
        <p>Total de países: ${paises.length}</p>
        <p>Población total: ${poblacionTotal.toLocaleString("es-EC")}</p>
        <p>Superficie total: ${superficieTotal.toLocaleString("es-EC")} km²</p>
    `;
}


document.getElementById("btnTodos").addEventListener("click", () => {
    mostrarPaises(paises);
});


document.getElementById("btnSudamerica").addEventListener("click", () => {
    filtrarSudamerica();
});


document.getElementById("btnReintentar").addEventListener("click", () => {
    obtenerPaises();
});


obtenerPaises();
