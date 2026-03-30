let todos = JSON.parse(localStorage.getItem('todos')) || [];
let isSorted = false;

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    const taskInput = document.getElementById('todo-input');
    const hoursInput = document.getElementById('hours-input');
    const errorMsg = document.getElementById('error-msg');

    const text = taskInput.value.trim();
    const hours = hoursInput.value;

    // ✅ SAFE priority handling (fix for your issue)
    const selected = document.querySelector('input[name="priority"]:checked');
    const priority = selected ? selected.value : "normal";

    // validation
    if (text === '') {
        errorMsg.innerText = "Task name can't be empty";
        return;
    } else {
        errorMsg.innerText = "";
    }

    if (hours === '') {
        alert("Please enter hours");
        return;
    }

    todos.push({
        text: text,
        hours: hours,
        priority: priority,
        completed: false
    });

    taskInput.value = '';
    hoursInput.value = '';

    saveTodos();
    renderTodos();
}

function toggleSort() {
    isSorted = !isSorted;

    if (isSorted) {
        alert("Sorted in Ascending Order (A → Z)");
    } else {
        alert("Back to Normal Order");
    }

    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

function renderTodos() {
    const list = document.getElementById('todo-list');
    list.innerHTML = '';

    let displayTodos = [...todos];

    if (isSorted) {
        displayTodos.sort((a, b) => a.text.localeCompare(b.text));
    }

    displayTodos.forEach((todo, index) => {
        const li = document.createElement('li');

        if (todo.completed) {
            li.classList.add('completed');
        }

        let priorityText = todo.priority === "urgent"
            ? `<span class="urgent">Urgent</span>`
            : `<span class="normal">Normal</span>`;

        li.innerHTML = `
            <span>${todo.text} - ${todo.hours} hrs (${priorityText})</span>
            <div>
                <button class="complete-btn" onclick="toggleComplete(${index})">✔</button>
                <button class="delete-btn" onclick="deleteTodo(${index})">✖</button>
            </div>
        `;

        list.appendChild(li);
    });
}


renderTodos();