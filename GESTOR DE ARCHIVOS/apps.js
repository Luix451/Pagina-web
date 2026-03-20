// Referencias del DOM
const inputTarea = document.getElementById("inputTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");

// Estado
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

// Renderizar tareas
function renderTareas() {
    listaTareas.innerHTML = "";

    tareas.forEach((tarea) => {
        const li = document.createElement("li");

        li.textContent = tarea.texto;

        if (tarea.completada) {
            li.style.textDecoration = "line-through";
        }

        // Marcar completada
        li.addEventListener("click", () => {
            toggleTarea(tarea.id);
        });

        // Botón eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "X";

        btnEliminar.addEventListener("click", (e) => {
            e.stopPropagation();
            eliminarTarea(tarea.id);
        });

        li.appendChild(btnEliminar);
        listaTareas.appendChild(li);
    });
}

// Guardar
function guardarTareas() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

// Agregar
function agregarTarea() {
    const texto = inputTarea.value.trim();

    if (texto === "") return;

    tareas.push({
        id: Date.now(),
        texto: texto,
        completada: false
    });

    guardarTareas();
    renderTareas();
    inputTarea.value = "";
}

// Eliminar
function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    guardarTareas();
    renderTareas();
}

// Toggle
function toggleTarea(id) {
    tareas = tareas.map(t => {
        if (t.id === id) {
            t.completada = !t.completada;
        }
        return t;
    });

    guardarTareas();
    renderTareas();
}

// Evento botón
btnAgregar.addEventListener("click", agregarTarea);

// Enter para agregar
inputTarea.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        agregarTarea();
    }
});

// Inicializar
renderTareas();