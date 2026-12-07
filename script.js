
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add Task
function addTask() {

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: taskName,
        completed: false
    });

    input.value = "";
    saveTasks();
}

// Enter Key Event
input.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.style.flex = "none";

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        let span = document.createElement("span");

        span.className = "task-text";
        span.textContent = task.name;

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {
            deleteTask(task.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    updateStats();
}

// Complete Task
function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
}

// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();
}

// Save Data
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

// Update Statistics
function updateStats() {

    let total = tasks.length;

    let completed = tasks.filter(
        task => task.completed
    ).length;

    let pending = total - completed;

    document.getElementById("total").textContent = total;

    document.getElementById("completed").textContent = completed;

    document.getElementById("pending").textContent = pending;
}

// Load Saved Tasks
displayTasks();
