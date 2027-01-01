
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function applyTheme(theme) {
    let isLight = theme === "light";

    document.body.classList.toggle("light", isLight);
    themeToggle.setAttribute("aria-pressed", isLight);
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeToggle.querySelector(".theme-label").textContent = isLight ? "Dark theme" : "Light theme";
    document.querySelector('meta[name="theme-color"]').content = isLight ? "#f4f6fa" : "#0b0e17";
}

themeToggle.addEventListener("click", function() {
    let nextTheme = document.body.classList.contains("light") ? "dark" : "light";
    localStorage.setItem("todoTheme", nextTheme);
    applyTheme(nextTheme);
});

applyTheme(localStorage.getItem("todoTheme") || "dark");

// Display tasks

function displayTasks() {

    taskList.innerHTML = "";

    document.getElementById("emptyState").classList.toggle("is-hidden", tasks.length > 0);

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let checkBtn = document.createElement("button");
        checkBtn.className = "check";
        checkBtn.type = "button";
        checkBtn.innerHTML = task.done
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle></svg>';
        checkBtn.setAttribute("aria-label", task.done ? "Mark task as not done" : "Mark task as done");

        let span = document.createElement("span");
        span.textContent = task.text;

        if (task.done) {
            span.classList.add("done");
        }

        let deleteBtn = document.createElement("button");
        deleteBtn.className = "delete";
        deleteBtn.type = "button";
        deleteBtn.setAttribute("aria-label", "Delete task");
        deleteBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6"></path></svg><span>Delete</span>';

        checkBtn.onclick = function() {
            tasks[index].done = !tasks[index].done;
            displayTasks();
        };

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            displayTasks();
        };

        li.append(checkBtn, span, deleteBtn);
        taskList.appendChild(li);

    });

    let completed = tasks.filter(task => task.done).length;

    document.getElementById("total").textContent = tasks.length;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent = tasks.length - completed;
    document.getElementById("listCount").textContent = tasks.length;
}

// Add new task

document.getElementById("addBtn").onclick = function() {

    let value = taskInput.value.trim();

    if (value !== "") {

        tasks.push({ text: value, done: false });

        taskInput.value = "";
        displayTasks();

        document.getElementById("message").textContent = "Task added successfully!";

    } else {
        document.getElementById("message").textContent = "Please enter a task!";
    }
};

// Save tasks

document.getElementById("saveBtn").onclick = function() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("message").textContent = "Tasks saved successfully!";

};

// Load saved tasks

displayTasks();
