const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const darkToggle = document.getElementById("darkModeToggle");

document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
    loadTheme();
});

addBtn.addEventListener("click", addTask);

// ENTER untuk tambah task
taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// DARK MODE TOGGLE
darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkToggle.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        darkToggle.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});

function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        darkToggle.textContent = "☀️";
    }
}

// ADD TASK
function addTask() {
    if (taskInput.value.trim() === "") return;

    const task = {
        text: taskInput.value,
        completed: false
    };

    createTaskElement(task);
    updateStorage();
    taskInput.value = "";
}

// CREATE TASK
function createTaskElement(task) {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.text;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const completeBtn = document.createElement("span");
    completeBtn.textContent = "✅";
    completeBtn.classList.add("icon-btn");
    completeBtn.onclick = () => {
        li.classList.toggle("completed");
        updateStorage();
    };

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "🗑️";
    deleteBtn.classList.add("icon-btn");
    deleteBtn.onclick = () => {
        li.classList.add("removing");
        setTimeout(() => {
            li.remove();
            updateStorage();
        }, 300);
    };

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
}

// STORAGE
function updateStorage() {
    const items = document.querySelectorAll("#taskList li");
    let tasks = [];

    items.forEach(item => {
        tasks.push({
            text: item.querySelector("span").textContent,
            completed: item.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTaskElement(task));
}
