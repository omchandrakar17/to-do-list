let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");
const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

let currentFilter = 'all';

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks(filter = 'all') {
    list.innerHTML = "";
    let filteredTasks = tasks;

    if (filter === 'active') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filteredTasks.length === 0) {
        emptyMsg.style.display = "block";
        if (filter === 'all') {
            emptyMsg.textContent = "No tasks yet. Add your first task!";
        } else if (filter === 'active') {
            emptyMsg.textContent = "You're all caught up! No active tasks.";
        } else if (filter === 'completed') {
            emptyMsg.textContent = "No completed tasks yet.";
        }
        return;
    }

    emptyMsg.style.display = "none";

    filteredTasks.forEach(task => {
        const originalIndex = tasks.indexOf(task);

        const li = document.createElement("li");

        const leftPart = document.createElement("div");
        leftPart.style.display = "flex";
        leftPart.style.alignItems = "center";
        leftPart.style.gap = "10px";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const text = document.createElement("span");
        text.textContent = task.text;
        if (task.completed) text.classList.add("completed");

        checkbox.onclick = function () {
            tasks[originalIndex].completed = !tasks[originalIndex].completed;
            saveTasks();
            showTasks(currentFilter);
        };

        leftPart.appendChild(checkbox);
        leftPart.appendChild(text);

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("delete-btn");
        delBtn.onclick = function () {
            tasks.splice(originalIndex, 1);
            saveTasks();
            showTasks(currentFilter);
        };

        li.appendChild(leftPart);
        li.appendChild(delBtn);

        list.appendChild(li);
    });
}

function addTask() {
    const text = input.value.trim();
    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({ text, completed: false });
    input.value = "";
    saveTasks();
    showTasks(currentFilter);
}

function setFilter(filter) {
    currentFilter = filter;
    showTasks(currentFilter);

    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(filter + 'Btn').classList.add('active');
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

allBtn.addEventListener("click", () => setFilter('all'));
activeBtn.addEventListener("click", () => setFilter('active'));
completedBtn.addEventListener("click", () => setFilter('completed'));

// Initial display
showTasks();