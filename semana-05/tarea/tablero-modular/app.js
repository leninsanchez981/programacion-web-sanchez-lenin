let tareas = [
    { id: 1, nombre: "Estudiar programación web", estado: "pendiente" },
    { id: 2, nombre: "Realizar ejercicios de JavaScript", estado: "progreso" },
    { id: 3, nombre: "Entregar tarea de programación", estado: "completada" }
];


const formulario = document.getElementById("formulario");
const nuevaTarea = document.getElementById("nuevaTarea");


const estados = ["pendiente", "progreso", "completada"];


function render() {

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
            });

            botones.appendChild(btnAnterior);
        }

        
        if (posicion < estados.length - 1) {
            const btnSiguiente = document.createElement("button");
            btnSiguiente.textContent = "→";
            btnSiguiente.classList.add("siguiente");

            btnSiguiente.addEventListener("click", () => {
                moverTarea(tarea.id, 1);
            });

            botones.appendChild(btnSiguiente);
        }

        
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "✕";
        btnEliminar.classList.add("eliminar");

        btnEliminar.addEventListener("click", () => {
            eliminarTarea(tarea.id);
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


formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nuevaTarea.value.trim();

    if (nombre === "") return;

    const nueva = {
        id: Date.now(),
        nombre: nombre,
        estado: "pendiente"
    };

    tareas.push(nueva);

    nuevaTarea.value = "";

    render();
});


function moverTarea(id, direccion) {
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) return;

    const posicion = estados.indexOf(tarea.estado);
    const nuevaPosicion = posicion + direccion;

    if (nuevaPosicion >= 0 && nuevaPosicion < estados.length) {
        tarea.estado = estados[nuevaPosicion];
        render();
    }
}


function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    render();
}


render();