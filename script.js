
const formTarea = document.getElementById('form-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');
const contador = document.getElementById('contador');
const btnEliminarCompletadas = document.getElementById('btn-eliminar-completadas');


formTarea.addEventListener('submit', function (e) {
    e.preventDefault();

    const texto = inputTarea.value.trim();

    if (texto === '') {
        return;
    }

    agregarTarea(texto);
    inputTarea.value = '';
    inputTarea.focus();
});


function agregarTarea(texto) {
    const li = document.createElement('li');
    li.classList.add('tarea-item');

    const span = document.createElement('span');
    span.classList.add('tarea-texto');
    span.textContent = texto;

    const divBotones = document.createElement('div');
    divBotones.classList.add('tarea-botones');

    const btnCompletar = document.createElement('button');
    btnCompletar.classList.add('btn-completar');
    btnCompletar.textContent = 'Completar';

    const btnEliminar = document.createElement('button');
    btnEliminar.classList.add('btn-eliminar');
    btnEliminar.textContent = 'Eliminar';


    btnCompletar.addEventListener('click', function () {
        li.classList.toggle('tarea-completada');
        actualizarContador();
    });


    btnEliminar.addEventListener('click', function () {
        li.remove();
        actualizarContador();
    });

    divBotones.appendChild(btnCompletar);
    divBotones.appendChild(btnEliminar);

    li.appendChild(span);
    li.appendChild(divBotones);

    listaTareas.appendChild(li);

    actualizarContador();
}


btnEliminarCompletadas.addEventListener('click', function () {
    const completadas = listaTareas.querySelectorAll('.tarea-completada');
    completadas.forEach(function (tarea) {
        tarea.remove();
    });
    actualizarContador();
});


function actualizarContador() {
    const pendientes = listaTareas.querySelectorAll('.tarea-item:not(.tarea-completada)');
    contador.textContent = pendientes.length;
}