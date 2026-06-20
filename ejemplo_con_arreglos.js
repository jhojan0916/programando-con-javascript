
    let tareas = []; // Arreglo para guardar las tareas

    function agregarTarea() {
      const input = document.getElementById("tareaInput");
      const tarea = input.value.trim();

      if (tarea !== "") {
        tareas.push(tarea); // Agregar al arreglo
        mostrarTareas();
        input.value = ""; // Limpiar campo
      }
    }

    function mostrarTareas() {
      const lista = document.getElementById("listaTareas");
      lista.innerHTML = "";

      tareas.forEach((tarea, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${tarea} <span class="delete" onclick="eliminarTarea(${index})">❌</span>`;
        lista.appendChild(li);
      });
    }

    function eliminarTarea(index) {
      tareas.splice(index, 1); // Eliminar del arreglo
      mostrarTareas();
    }
  