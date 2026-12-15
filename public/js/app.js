/**
 * TaskFlow · Lógica de la aplicación
 *
 * Flujo general:
 *   1. Al cargar, se leen las tareas guardadas en LocalStorage.
 *   2. Cada acción del usuario (añadir, completar, eliminar, filtrar)
 *      modifica el array `tasks` o el filtro actual.
 *   3. Después de cada cambio se guarda en LocalStorage y se vuelve a
 *      pintar la interfaz con render().
 */

'use strict';

/* ==========================================================================
   Configuración y estado
   ========================================================================== */

const STORAGE_KEY = 'taskflow.tasks';

const PRIORITY_LABELS = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
};

const EMPTY_MESSAGES = {
  all: 'No hay tareas todavía. ¡Añade la primera!',
  pending: 'No tienes tareas pendientes. ¡Buen trabajo!',
  completed: 'Todavía no has completado ninguna tarea.',
};

/**
 * Estructura de una tarea.
 * @typedef {Object} Task
 * @property {string} id         Identificador único.
 * @property {string} title      Texto de la tarea.
 * @property {'low'|'medium'|'high'} priority  Prioridad.
 * @property {boolean} completed Si está completada o no.
 * @property {number} createdAt  Fecha de creación (timestamp en ms).
 */

/** @type {Task[]} */
let tasks = loadTasks();

/** @type {'all'|'pending'|'completed'} */
let currentFilter = 'all';

/** ID de la última tarea añadida, para animar solo esa. */
let lastAddedId = null;

/* ==========================================================================
   Referencias al DOM
   ========================================================================== */

const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const priorityInput = document.getElementById('task-priority');
const taskList = document.getElementById('task-list');
const taskTemplate = document.getElementById('task-template');
const emptyState = document.getElementById('empty-state');
const filterButtons = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const announcer = document.getElementById('announcer');

const statTotal = document.getElementById('stat-total');
const statPending = document.getElementById('stat-pending');
const statCompleted = document.getElementById('stat-completed');
const statProgress = document.getElementById('stat-progress');
const statProgressText = document.getElementById('stat-progress-text');

/* ==========================================================================
   Persistencia (LocalStorage)
   ========================================================================== */

/**
 * Lee las tareas guardadas. Si no hay nada o los datos están dañados,
 * devuelve un array vacío para que la app no se rompa.
 * @returns {Task[]}
 */
function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('No se han podido leer las tareas guardadas:', error);
    return [];
  }
}

/** Guarda el array de tareas en LocalStorage. */
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('No se han podido guardar las tareas:', error);
  }
}

/* ==========================================================================
   Lógica de tareas
   ========================================================================== */

/** Genera un ID único para cada tarea. */
function generateId() {
  if (window.crypto && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Crea un objeto tarea nuevo.
 * @param {string} title
 * @param {'low'|'medium'|'high'} priority
 * @returns {Task}
 */
function createTask(title, priority) {
  return {
    id: generateId(),
    title,
    priority: PRIORITY_LABELS[priority] ? priority : 'medium',
    completed: false,
    createdAt: Date.now(),
  };
}

/** Busca una tarea por su ID. */
function findTask(id) {
  return tasks.find((task) => task.id === id);
}

function addTask(title, priority) {
  const task = createTask(title, priority);
  tasks = [task, ...tasks];
  lastAddedId = task.id;
  update();
  announce(`Tarea añadida: ${task.title}`);
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  update();

  const task = findTask(id);
  announce(task.completed ? `Tarea completada: ${task.title}` : `Tarea marcada como pendiente: ${task.title}`);
}

function deleteTask(id) {
  const task = findTask(id);
  tasks = tasks.filter((item) => item.id !== id);
  update();
  announce(`Tarea eliminada: ${task.title}`);
}

function clearCompleted() {
  const removed = tasks.filter((task) => task.completed).length;
  tasks = tasks.filter((task) => !task.completed);
  update();
  announce(removed === 1 ? 'Se ha eliminado 1 tarea completada' : `Se han eliminado ${removed} tareas completadas`);
  titleInput.focus();
}

/** Devuelve las tareas que corresponden al filtro activo. */
function getFilteredTasks() {
  if (currentFilter === 'pending') return tasks.filter((task) => !task.completed);
  if (currentFilter === 'completed') return tasks.filter((task) => task.completed);
  return tasks;
}

/** Calcula las estadísticas a partir del array de tareas. */
function getStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, pending, progress };
}

/* ==========================================================================
   Renderizado
   ========================================================================== */

/**
 * Crea el elemento <li> de una tarea clonando la plantilla del HTML.
 * Se usa textContent (y no innerHTML) para que el texto del usuario
 * nunca se interprete como HTML.
 * @param {Task} task
 * @returns {HTMLLIElement}
 */
function createTaskElement(task) {
  const item = taskTemplate.content.firstElementChild.cloneNode(true);
  const checkbox = item.querySelector('.task-checkbox');
  const title = item.querySelector('.task-title');
  const priority = item.querySelector('.task-priority');
  const priorityLabel = item.querySelector('.task-priority-label');
  const deleteBtn = item.querySelector('.task-delete');
  const checkboxId = `task-${task.id}`;

  item.dataset.id = task.id;
  item.dataset.completed = String(task.completed);

  checkbox.id = checkboxId;
  checkbox.checked = task.completed;

  title.htmlFor = checkboxId;
  title.textContent = task.title;

  priority.dataset.priority = task.priority;
  priorityLabel.textContent = PRIORITY_LABELS[task.priority];

  // Animación de entrada solo para la tarea recién creada
  // (motion-safe: no se anima si el usuario ha pedido reducir el movimiento)
  if (task.id === lastAddedId) {
    item.classList.add('motion-safe:animate-task-in');
  }

  deleteBtn.setAttribute('aria-label', `Eliminar tarea: ${task.title}`);

  return item;
}

function renderTasks() {
  const visibleTasks = getFilteredTasks();
  taskList.replaceChildren(...visibleTasks.map(createTaskElement));

  emptyState.textContent = EMPTY_MESSAGES[currentFilter];
  emptyState.hidden = visibleTasks.length > 0;

  lastAddedId = null;
}

function renderStats() {
  const { total, completed, pending, progress } = getStats();

  statTotal.textContent = total;
  statPending.textContent = pending;
  statCompleted.textContent = completed;
  statProgress.value = progress;
  statProgress.textContent = `${progress} %`;
  statProgressText.textContent = `${progress} % completado`;

  clearCompletedBtn.disabled = completed === 0;
}

function renderFilters() {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function render() {
  renderTasks();
  renderStats();
  renderFilters();
}

/** Guarda y vuelve a pintar: se llama después de cada cambio. */
function update() {
  saveTasks();
  render();
}

/**
 * Anuncia un mensaje a los lectores de pantalla mediante la región
 * aria-live del HTML. Se vacía antes para que se lea aunque el texto se repita.
 * @param {string} message
 */
function announce(message) {
  announcer.textContent = '';
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

/**
 * Después de eliminar una tarea, mueve el foco a la tarea que ocupa su
 * lugar (o a la anterior). Si no queda ninguna, vuelve al formulario.
 * Así quien usa el teclado no pierde su posición en la página.
 * @param {number} index Posición que ocupaba la tarea eliminada.
 */
function focusAfterDelete(index) {
  const items = taskList.querySelectorAll('.task-item');
  const target = items[index] || items[index - 1];
  if (target) {
    target.querySelector('.task-checkbox').focus();
  } else {
    titleInput.focus();
  }
}

/* ==========================================================================
   Eventos
   ========================================================================== */

// Añadir tarea
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (!title) {
    titleInput.setCustomValidity('Escribe un título para la tarea.');
    titleInput.reportValidity();
    return;
  }

  addTask(title, priorityInput.value);
  form.reset();
  titleInput.focus();
});

// Al escribir, se quita el mensaje de error
titleInput.addEventListener('input', () => {
  titleInput.setCustomValidity('');
});

// Completar y eliminar (delegación de eventos: un solo listener para toda la lista)
taskList.addEventListener('change', (event) => {
  if (!event.target.matches('.task-checkbox')) return;
  const { id } = event.target.closest('.task-item').dataset;
  toggleTask(id);
});

taskList.addEventListener('click', (event) => {
  const deleteBtn = event.target.closest('.task-delete');
  if (!deleteBtn) return;

  const item = deleteBtn.closest('.task-item');
  const index = [...taskList.children].indexOf(item);
  deleteTask(item.dataset.id);
  focusAfterDelete(index);
});

// Filtros
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    render();

    const count = getFilteredTasks().length;
    announce(`Mostrando ${count} ${count === 1 ? 'tarea' : 'tareas'}: ${button.textContent.trim().toLowerCase()}`);
  });
});

// Borrar todas las completadas
clearCompletedBtn.addEventListener('click', clearCompleted);

// Si la app está abierta en otra pestaña y cambian las tareas, se sincroniza
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) return;
  tasks = loadTasks();
  render();
});

/* ==========================================================================
   Inicio
   ========================================================================== */

render();
