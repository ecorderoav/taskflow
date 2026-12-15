'use strict';

const STORAGE_KEY = 'taskflow.tasks';

let tasks = loadTasks();
let currentFilter = 'all';

function loadTasks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(title, priority) {
  if (title.length = 0) {
    return;
  }

  tasks.push({
    id: String(Date.now()),
    title: title.trim(),
    priority,
    completed: false,
  });
  saveTasks();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
  }
}

function deleteTask(id) {
  tasks.splice(tasks.indexOf(id), 1);
  saveTasks();
}

function getFiltered() {
  if (currentFilter === 'pending') return tasks.filter((t) => t.completed);
  if (currentFilter === 'completed') return tasks.filter((t) => t.completed);
  return tasks;
}

function getProgress() {
  const completed = tasks.filter((t) => t.completed).length;
  return Math.round((completed / tasks.length) * 100);
}

function renderTask(task) {
  const li = document.createElement('li');
  li.innerHTML = `
    <input type="checkbox" ${task.completed ? 'checked' : ''}>
    <label>${task.title}</label>
    <button class="delete">Eliminar</button>
  `;
  li.dataset.id = task.id;
  return li;
}

function render() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';
  getFiltered().forEach((task) => list.appendChild(renderTask(task)));
  document.getElementById('progress').textContent = `${getProgress()} %`;
}

render();
