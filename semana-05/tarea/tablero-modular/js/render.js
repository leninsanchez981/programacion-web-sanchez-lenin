import { tareas, estados } from "./estado.js";
import { moverTarea, eliminarTarea } from "./tareas.js";

export function render() {
    estados.forEach(estado => {
        document.getElementById(estado).textContent = "";
    });

    tareas.forEach(tarea => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarea");

        const nombre = document.createElement("p");
        nombre.textContent = tarea.nombre;

        const botones = document.createElement("div");
        botones.classList.add("botones");

        const posicion = estados.indexOf(tarea.estado);

        if (posicion > 0) {
            const btnAnterior = document.createElement("button");
            btnAnterior.textContent = "←";
            btnAnterior.classList.add("anterior");

            btnAnterior.addEventListener("click", () => {
                moverTarea(tarea.id, -1);
                render();
            });

            botones.appendChild(btnAnterior);
        }

        if (posicion < estados.length - 1) {
            const btnSiguiente = document.createElement("button");
            btnSiguiente.textContent = "→";
            btnSiguiente.classList.add("siguiente");

            btnSiguiente.addEventListener("click", () => {
                moverTarea(tarea.id, 1);
                render();
            });

            botones.appendChild(btnSiguiente);
        }

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "✕";
        btnEliminar.classList.add("eliminar");

        btnEliminar.addEventListener("click", () => {
            eliminarTarea(tarea.id);
            render();
        });

        botones.appendChild(btnEliminar);

        tarjeta.appendChild(nombre);
        tarjeta.appendChild(botones);

        document.getElementById(tarea.estado).appendChild(tarjeta);
    });

    document.getElementById("contador-pendiente").textContent =
        tareas.filter(t => t.estado === "pendiente").length;

    document.getElementById("contador-progreso").textContent =
        tareas.filter(t => t.estado === "progreso").length;

    document.getElementById("contador-completada").textContent =
        tareas.filter(t => t.estado === "completada").length;
}
