import { agregarTarea } from "./tareas.js";
import { render } from "./render.js";

const formulario = document.getElementById("formulario");
const nuevaTarea = document.getElementById("nuevaTarea");

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nuevaTarea.value.trim();

    if (nombre === "") return;

    agregarTarea(nombre);

    nuevaTarea.value = "";

    render();
});

render();
