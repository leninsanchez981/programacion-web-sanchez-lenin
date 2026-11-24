const formulario = document.getElementById("formulario");
const metodo = document.getElementById("metodo");
const campoUrl = document.getElementById("url");
const respuesta = document.getElementById("respuesta");
const historial = document.getElementById("historial");
const limpiar = document.getElementById("limpiar");

async function realizarSolicitud(method, url) {
  const inicio = performance.now();

  try {
    const response = await fetch(url, {
      method,
      cache: "no-store"
    });

    const texto = method === "HEAD" ? "" : await response.text();
    const tiempo = Math.round(performance.now() - inicio);
    const tamano = new Blob([texto]).size;
    const tipo = response.headers.get("Content-Type") || "No especificado";

    mostrarRespuesta(response, texto, tamano, tiempo);
    agregarHistorial(method, url, response.status, tipo, tamano, tiempo);

  } catch (error) {
    respuesta.innerHTML = `
      <p class="estado-error">Sin respuesta del servidor</p>
      <p>${error.message}</p>
    `;

    agregarHistorial(method, url, "Error", "-", 0, "-");
  }
}

function mostrarRespuesta(response, texto, tamano, tiempo) {
  let significado = "Respuesta recibida";

  if (response.status >= 200 && response.status < 300) {
    significado = "Solicitud exitosa";
  } else if (response.status >= 300 && response.status < 400) {
    significado = "Redirección";
  } else if (response.status >= 400 && response.status < 500) {
    significado = "Error del cliente";
  } else if (response.status >= 500) {
    significado = "Error del servidor";
  }

  respuesta.innerHTML = `
    <h3 class="${response.ok ? "estado-ok" : "estado-error"}">
      ${response.status} ${response.statusText}
    </h3>
    <p><strong>Significado:</strong> ${significado}</p>
    <p><strong>Content-Type:</strong>
      ${response.headers.get("Content-Type") || "No especificado"}
    </p>
    <p><strong>Tamaño:</strong> ${tamano} bytes</p>
    <p><strong>Tiempo:</strong> ${tiempo} ms</p>
    <h4>Contenido de la respuesta:</h4>
    <pre>${escapar(texto.slice(0, 300)) || "Sin cuerpo de respuesta"}</pre>
  `;
}

function agregarHistorial(method, url, status, tipo, tamano, tiempo) {
  const fila = document.createElement("tr");

  const valores = [method, url, status, tipo, `${tamano} B`, `${tiempo} ms`];

  valores.forEach(valor => {
    const celda = document.createElement("td");
    celda.textContent = valor;
    fila.appendChild(celda);
  });

  historial.prepend(fila);
}

function escapar(texto) {
  return texto.replace(/[&<>"']/g, caracter => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caracter]);
}


document.querySelectorAll("[data-method][data-url]").forEach(boton => {
  boton.addEventListener("click", () => {
    realizarSolicitud(
      boton.dataset.method,
      boton.dataset.url
    );
  });
});


formulario.addEventListener("submit", event => {
  event.preventDefault();

  realizarSolicitud(
    metodo.value,
    campoUrl.value.trim()
  );
});


limpiar.addEventListener("click", () => {
  historial.innerHTML = "";
  respuesta.innerHTML = "<p>Esperando una solicitud HTTP...</p>";
});
