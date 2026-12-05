
const API_URL = "http://52.64.110.110/api/todos";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const message = document.getElementById("message");

// GET: Display all todos
async function getTodos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        const todos = await response.json();

        renderTodos(todos);

    } catch (error) {
        console.error("Get error:", error);
        message.textContent = "Cannot load tasks: " + error.message;
    }
}

// Display todos
function renderTodos(todos) {
    todoList.innerHTML = "";

    taskCount.textContent = `${todos.length} tasks`;

    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.className = "todo-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            updateTodo(todo._id, {
                completed: checkbox.checked
            });
        });

        const title = document.createElement("span");
        title.className = "todo-title";
        title.textContent = todo.title;

        if (todo.completed) {
            title.classList.add("completed");
        }

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            const newTitle = prompt("Edit your task:", todo.title);

            if (newTitle && newTitle.trim()) {
                updateTodo(todo._id, {
                    title: newTitle.trim()
                });
            }
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTodo(todo._id);
        });

        li.append(checkbox, title, editButton, deleteButton);
        todoList.appendChild(li);
    });
}

// POST: Add new todo
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = input.value.trim();

    if (!title) return;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                completed: false
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        input.value = "";
        message.textContent = "Task added successfully!";

        await getTodos();

    } catch (error) {
        console.error("Add error:", error);
        message.textContent = error.message;
    }
});

// PUT: Update todo
async function updateTodo(id, data) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Failed to update task");
        }

        message.textContent = "Task updated successfully!";
        await getTodos();

    } catch (error) {
        console.error("Update error:", error);
        message.textContent = error.message;
    }
}

// DELETE: Delete todo
async function deleteTodo(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        message.textContent = "Task deleted successfully!";
        await getTodos();

    } catch (error) {
        console.error("Delete error:", error);
        message.textContent = error.message;
    }
}

// Load todos when page opens
getTodos();