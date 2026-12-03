const inputTarea = document.querySelector('#input-tarea');
const btnAgregar = document.querySelector('#btn-agregar');
const mensajeError = document.querySelector('#mensaje-error');
const mensajeVacio = document.querySelector('#mensaje-vacio');
const listaTareas = document.querySelector('#lista-tareas');
const contadores = document.querySelector('#contadores');
const barraContenedor = document.querySelector('.barra-contenedor');
const barraProgreso = document.querySelector('#barra-progreso');
const textoProgreso = document.querySelector('#texto-progreso');

function actualizarResumen() {
  const total = listaTareas.querySelectorAll('.tarea-item').length;
  const completadas = listaTareas.querySelectorAll('.tarea-item.completada').length;
  const pendientes = total - completadas;
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

  contadores.textContent = `Total: ${total} | Completadas: ${completadas} | Pendientes: ${pendientes}`;
  barraProgreso.style.width = `${porcentaje}%`;
  barraContenedor.setAttribute('aria-valuenow', porcentaje);
  textoProgreso.textContent = `${porcentaje} % completado`;
  mensajeVacio.classList.toggle('oculto', total > 0);
}

function crearTarea(texto) {
  const item = document.createElement('li');
  item.classList.add('tarea-item');

  const spanTexto = document.createElement('span');
  spanTexto.classList.add('tarea-texto');
  spanTexto.textContent = texto;

  const acciones = document.createElement('div');
  acciones.classList.add('acciones-tarea');

  const btnCompletar = document.createElement('button');
  btnCompletar.type = 'button';
  btnCompletar.classList.add('btn', 'btn-completar');
  btnCompletar.textContent = 'Completar';

  const btnEliminar = document.createElement('button');
  btnEliminar.type = 'button';
  btnEliminar.classList.add('btn', 'btn-eliminar');
  btnEliminar.textContent = 'Eliminar';

  acciones.append(btnCompletar, btnEliminar);
  item.append(spanTexto, acciones);
  return item;
}

function agregarTarea() {
  const texto = inputTarea.value.trim();

  if (texto === '') {
    mensajeError.textContent = 'Escribe una tarea antes de agregar.';
    return;
  }

  mensajeError.textContent = '';
  listaTareas.append(crearTarea(texto));
  inputTarea.value = '';
  inputTarea.focus();
  actualizarResumen();
}

btnAgregar.addEventListener('click', agregarTarea);

inputTarea.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter') {
    agregarTarea();
  }
});

listaTareas.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button');
  if (!boton) return;

  const item = boton.closest('.tarea-item');

  if (boton.classList.contains('btn-completar')) {
    const completada = item.classList.toggle('completada');
    boton.classList.toggle('desmarcar', completada);
    boton.textContent = completada ? 'Desmarcar' : 'Completar';
  } else if (boton.classList.contains('btn-eliminar')) {
    item.remove();
  }

  actualizarResumen();
});

actualizarResumen();
