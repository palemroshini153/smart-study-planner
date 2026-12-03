
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function addTask() {
    const taskName = document.getElementById("taskInput").value.trim();
    const subject = document.getElementById("subjectInput").value.trim();
    const date = document.getElementById("dateInput").value;

    if (!taskName || !subject || !date) {
        alert("Please fill in all fields!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: taskName,
        subject: subject,
        date: date,
        completed: false
    });

    saveTasks();
    displayTasks();

    document.getElementById("taskInput").value = "";
    document.getElementById("subjectInput").value = "";
    document.getElementById("dateInput").value = "";
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveTasks();
    displayTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = task.completed ? "task completed" : "task";

        const details = document.createElement("div");
        const heading = document.createElement("h3");
        const info = document.createElement("p");

        heading.textContent = task.name;
        info.textContent = `${task.subject} | Deadline: ${task.date}`;

        details.append(heading, info);

        const actions = document.createElement("div");

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.onclick = () => toggleTask(task.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteTask(task.id);

        actions.append(completeButton, deleteButton);
        div.append(details, actions);
        taskList.appendChild(div);
    });

    const completed = tasks.filter(task => task.completed).length;
    const percentage = tasks.length
        ? Math.round((completed / tasks.length) * 100)
        : 0;

    document.getElementById("progressText").textContent =
        `${percentage}% Completed (${completed}/${tasks.length} tasks)`;

    document.getElementById("progressFill").style.width =
        percentage + "%";
}

displayTasks();
