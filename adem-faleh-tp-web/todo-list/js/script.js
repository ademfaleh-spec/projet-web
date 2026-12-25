const STORAGE_KEY = "esen_todo_tasks";
const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const errorMessage = document.getElementById("error-message");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  try { return saved ? JSON.parse(saved) : []; } catch (e) { return []; }
}
function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function updateCounter() {
  const remaining = tasks.filter((t) => !t.completed).length;
  taskCounter.textContent = `${remaining} ${remaining > 1 ? "tâches restantes" : "tâche restante"}`;
}
function renderTasks() {
  taskList.innerHTML = "";
  const filtered = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });
  if (filtered.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "Aucune tâche à afficher.";
    taskList.appendChild(empty);
    updateCounter();
    return;
  }
  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item${task.completed ? " completed" : ""}`;
    const content = document.createElement("div");
    content.className = "task-content";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Marquer "${task.text}" comme terminée`);
    checkbox.addEventListener("change", () => toggleTask(task.id));
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;
    content.appendChild(checkbox);
    content.appendChild(span);
    const actions = document.createElement("div");
    actions.className = "task-actions";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-action btn-edit";
    editBtn.textContent = "Modifier";
    editBtn.addEventListener("click", () => editTask(task.id));
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-action btn-delete";
    deleteBtn.textContent = "Supprimer";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(content);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
  updateCounter();
}
function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) { errorMessage.textContent = "Veuillez saisir une tâche non vide."; return; }
  errorMessage.textContent = "";
  tasks.push({ id: Date.now(), text: trimmed, completed: false });
  saveTasks(); renderTasks(); taskInput.value = ""; taskInput.focus();
}
function toggleTask(id) {
  tasks = tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task);
  saveTasks(); renderTasks();
}
function editTask(id) {
  const target = tasks.find((task) => task.id === id);
  if (!target) return;
  const updated = prompt("Modifier la tâche :", target.text);
  if (updated === null) return;
  const trimmed = updated.trim();
  if (!trimmed) { errorMessage.textContent = "Le texte de la tâche ne peut pas être vide."; return; }
  errorMessage.textContent = ""; target.text = trimmed; saveTasks(); renderTasks();
}
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks(); renderTasks();
}
todoForm.addEventListener("submit", (e) => { e.preventDefault(); addTask(taskInput.value); });
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});
renderTasks();
