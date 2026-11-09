import { tareas, estados } from "./estado.js";

export function agregarTarea(nombre) {
    const nueva = {
        id: Date.now(),
        nombre: nombre,
        estado: "pendiente"
    };

    tareas.push(nueva);
}

export function moverTarea(id, direccion) {
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) return;

    const posicion = estados.indexOf(tarea.estado);
    const nuevaPosicion = posicion + direccion;

    if (nuevaPosicion >= 0 && nuevaPosicion < estados.length) {
        tarea.estado = estados[nuevaPosicion];
    }
}

export function eliminarTarea(id) {
    const posicion = tareas.findIndex(t => t.id === id);

    if (posicion !== -1) {
        tareas.splice(posicion, 1);
    }
}
