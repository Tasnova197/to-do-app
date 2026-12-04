
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const message = document.getElementById("message");
const statusText = document.getElementById("status");
const counter = document.getElementById("counter");

let tasks = [];

// Load tasks from API
async function loadTasks() {
    statusText.textContent = "Loading tasks...";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=10"
        );

        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        const data = await response.json();

        tasks = data.map(function(item) {
            return {
                id: item.id,
                title: item.title,
                completed: item.completed
            };
        });

        showTasks();

    } catch (error) {
        statusText.textContent = "Something went wrong!";
    }
}

// Display tasks
function showTasks() {
    taskList.innerHTML = "";

    let completedCount = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completedCount++;
        }
    }

    counter.textContent =
        completedCount + " of " + tasks.length + " completed";

    if (tasks.length === 0) {
        statusText.textContent = "No tasks found.";
        return;
    }

    statusText.textContent = "";

    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];

        const li = document.createElement("li");

        if (task.completed) {
            li.className = "completed";
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            showTasks();
        });

        const title = document.createElement("span");
        title.textContent = task.title;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            showTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(title);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    }
}

// Add new task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskTitle = input.value.trim();

    if (taskTitle === "") {
        message.textContent = "Please write a task first.";
        return;
    }

    const newTask = {
        id: Date.now(),
        title: taskTitle,
        completed: false
    };

    tasks.unshift(newTask);

    input.value = "";
    message.textContent = "";

    showTasks();
});

input.addEventListener("input", function() {
    message.textContent = "";
});

// Start application
loadTasks();
