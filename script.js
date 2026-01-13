// DOM ELEMENTS 
const todo = document.querySelector("#todo");
const progress = document.querySelector("#Progress");
const done = document.querySelector("#Done");

const modalBtn = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const addBtn = document.querySelector("#add-new-task");

const input = document.querySelector("#textinput");
const textarea = document.querySelector("#textarea");

let draggedElement = null;

// LOCAL STORAGE 
const STORAGE_KEY = "kanban_tasks";

function getTasks() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// DRAGGABLE 
function makeTaskDraggable(task) {
    task.setAttribute("draggable", "true");

    task.addEventListener("dragstart", () => {
        draggedElement = task;
    });

    task.addEventListener("dragend", () => {
        draggedElement = null;
    });
}

//  COLUMN DRAG EVENTS 
function addDragEvents(column) {
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", () => {
        column.classList.remove("hover-over");
    });

    column.addEventListener("drop", () => {
        if (!draggedElement) return;

        column.appendChild(draggedElement);
        column.classList.remove("hover-over");

        const taskId = draggedElement.dataset.id;
        const tasks = getTasks();

        const status =
            column.id === "todo" ? "todo" :
            column.id === "Progress" ? "progress" :
            "done";

        tasks.forEach(task => {
            if (task.id === taskId) {
                task.status = status;
            }
        });

        saveTasks(tasks);
    });
}

addDragEvents(todo);
addDragEvents(progress);
addDragEvents(done);

//  CREATE TASK ELEMENT 
function createTaskElement(taskData) {
    const task = document.createElement("div");
    task.className = "task";
    task.dataset.id = taskData.id;

    task.innerHTML = `
        <h2>${taskData.title}</h2>
        <p>${taskData.description}</p>
        <button class="delete">Delete</button>
    `;

    makeTaskDraggable(task);
    return task;
}

// LOAD TASKS ON PAGE LOAD 
function loadTasks() {
    const tasks = getTasks();

    tasks.forEach(task => {
        const taskEl = createTaskElement(task);

        if (task.status === "todo") {
            todo.appendChild(taskEl);
        } else if (task.status === "progress") {
            progress.appendChild(taskEl);
        } else {
            done.appendChild(taskEl);
        }
    });
}

loadTasks();

//  ADD NEW TASK 
addBtn.addEventListener("click", () => {
    const title = input.value.trim();
    const description = textarea.value.trim();

    if (!title) return;

    const newTask = {
        id: Date.now().toString(),
        title,
        description,
        status: "todo"
    };

    const tasks = getTasks();
    tasks.push(newTask);
    saveTasks(tasks);

    const taskEl = createTaskElement(newTask);
    todo.appendChild(taskEl);

    input.value = "";
    textarea.value = "";
    modal.style.display = "none";
});

// DELETE TASK 
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
        const taskEl = e.target.closest(".task");
        const taskId = taskEl.dataset.id;

        taskEl.remove();

        const tasks = getTasks().filter(task => task.id !== taskId);
        saveTasks(tasks);
    }
});

// MODAL 
modalBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});
