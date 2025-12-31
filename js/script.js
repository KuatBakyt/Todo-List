const addInputTodo = document.getElementById('input-add-todo')
const addButton = document.getElementById("add-button")

const editModal = document.getElementById('edit-modal');
const editInput = document.getElementById('edit-input');
const saveEditBtn = document.getElementById('save-edit');
const cancelEditBtn = document.getElementById('cancel-edit');

let currentFilter = 'all'

document.getElementById("filters").addEventListener('click', (e) => {
    if (e.target.tagName === "BUTTON") {
        currentFilter = e.target.dataset.filter;

        document.querySelectorAll('#filters button').forEach(btn => btn.classList.remove('active'))
        e.target.classList.add('active')
        renderTodos();
    }
})

let editingIndex = null;

const STORAGE_KEY = 'todos';
const todos = loadTodos();

addButton.addEventListener('click', function (e) {
    e.preventDefault();

    const text = addInputTodo.value.trim();

    const newTodo = {
        id: Date.now(),
        text: text,
        done: false
    }

    if (text === '') return;

    todos.push(newTodo)
    saveTodos(todos);
    renderTodos()
    addInputTodo.value = "";
})

saveEditBtn.addEventListener('click', () => {
    let newText = editInput.value.trim();
    if (newText !== "") {
        todos[editingIndex].text = newText
        saveTodos(todos);
        renderTodos()
    }
    closeModal()
})

cancelEditBtn.addEventListener('click', closeModal)

function openModal(index) {
    editingIndex = index;
    editInput.value = todos[index].text;
    editModal.style.display = 'block';
}

function closeModal() {
    editModal.style.display = 'none';
    editingIndex = null;
}


function renderTodos() {
    let list = document.getElementById('list-items')
    list.innerHTML = ''

    let filtredTodos = todos;


    if (currentFilter === "active") {
        filtredTodos = todos.filter(todo => !todo.done)
    } else if (currentFilter === "completed") {
        filtredTodos = todos.filter(todo => todo.done)
    }


    filtredTodos.forEach((todo, index) => {
        let li = document.createElement('li');
        let funcLi = document.createElement('div');
        funcLi.className = "func-img"
        funcLi.style.display = "flex"
        funcLi.style.alignItems = "center"
        li.textContent = todo.text
        li.style.cursor = 'pointer'

        if (todo.done) {
            li.style.textDecoration = 'line-through'
            li.style.color = 'gray'
        }

        li.addEventListener('click', () => {
            todos[index].done = !todos[index].done
            saveTodos(todos);
            renderTodos()
        })

        const deleteButton = document.createElement('img')
        deleteButton.src = './img/basket.png'
        deleteButton.alt = 'удалить'
        deleteButton.style.width = '35px'
        deleteButton.style.height = '37px'
        deleteButton.style.margin = '7px'
        deleteButton.style.cursor = 'pointer'

        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation();

            li.classList.add('fade-out');
            setTimeout(() => {
                todos.splice(index, 1);
                saveTodos(todos);
                renderTodos();
            }, 300);
        })

        const editButton = document.createElement('img')
        editButton.src = './img/pen.png'
        editButton.alt = 'удалить'
        editButton.style.width = '30px'
        editButton.style.height = '32px'
        editButton.style.margin = '7px'
        editButton.style.cursor = 'pointer'

        editButton.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(index)
        })

        li.appendChild(funcLi)
        funcLi.appendChild(deleteButton)
        funcLi.appendChild(editButton)
        list.appendChild(li)
        li.classList.add('todo-item');
    })
}

function saveTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

function loadTodos() {
    let save = localStorage.getItem(STORAGE_KEY)
    return save ? JSON.parse(save) : []
}

renderTodos()