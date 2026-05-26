const taskForm = document.querySelector('.task-form')
const taskInput = document.querySelector('#task-input')
const taskList = document.querySelector('.task-list')
const addTaskButton = document.querySelector('.add-task-button')
const taskMenu = document.querySelector('.task-menu')
const clearCompletedButton = document.querySelector('#clear-completed')
const clearAllButton = document.querySelector('#clear-all')
const cancelButton = document.querySelector('.task-form button[type="reset"]')
const taskFormLabel = document.querySelector('.task-form__label')
const deleteButton = document.querySelector('#delete-task')

function toggleForm() {
    taskForm.hidden = !taskForm.hidden
    addTaskButton.hidden = !taskForm.hidden
}

addTaskButton.addEventListener('click', toggleForm)

cancelButton.addEventListener('click', () => {
    taskForm.reset()
    resetFormState()
    toggleForm()
})

let tasks = [
    { id: 1, description: 'Tarefa concluída', completed: true },
    { id: 2, description: 'Tarefa pendente', completed: false },
    { id: 3, description: 'Tarefa pendente', completed: false }
]

let editingTask = null

function resetFormState() {
    editingTask = null
    taskFormLabel.textContent = 'Adicionando tarefa'
    deleteButton.hidden = true
}

function createTaskElement(task) {
    const item = document.createElement('li')
    item.classList.add('task-list__item')
    if (task.completed) {
        item.classList.add('task-list__item--complete')
    }

    const statusButton = document.createElement('button')
    statusButton.type = 'button'
    statusButton.classList.add('task-list__status')
    statusButton.setAttribute('aria-pressed', task.completed)
    statusButton.setAttribute(
        'aria-label',
        task.completed ? 'Marcar tarefa como pendente' : 'Marcar tarefa como concluída'
    )
    statusButton.addEventListener('click', () => {
        task.completed = !task.completed
        renderTasks()
    })

    const statusIcon = document.createElement('img')
    statusIcon.src = task.completed ? '/icons/check_circle.svg' : '/icons/check_circle_pending.svg'
    statusIcon.alt = ''

    const description = document.createElement('p')
    description.classList.add('task-list__description')
    description.textContent = task.description

    const editButton = document.createElement('button')
    editButton.type = 'button'
    editButton.classList.add('task-list__edit')
    editButton.setAttribute('aria-label', 'Editar tarefa')
    editButton.addEventListener('click', () => {
        editingTask = task
        taskInput.value = task.description
        taskFormLabel.textContent = 'Editando tarefa'
        deleteButton.hidden = false
        if (taskForm.hidden) {
            toggleForm()
        }
    })

    const editIcon = document.createElement('span')
    editIcon.classList.add('icon', 'icon--edit', 'icon--lg')
    editIcon.setAttribute('aria-hidden', 'true')

    statusButton.appendChild(statusIcon)
    editButton.appendChild(editIcon)
    item.appendChild(statusButton)
    item.appendChild(description)
    item.appendChild(editButton)

    return item
}

function renderTasks() {
    taskList.innerHTML = ''
    tasks.forEach((task) => {
        const item = createTaskElement(task)
        taskList.appendChild(item)
    })
}

renderTasks()

taskForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const formData = new FormData(taskForm)
    const description = formData.get('task')

    if (editingTask) {
        editingTask.description = description
    } else {
        tasks.push({
            id: Date.now(),
            description,
            completed: false
        })
    }

    resetFormState()
    renderTasks()
    taskForm.reset()
    toggleForm()
})

deleteButton.addEventListener('click', () => {
    tasks = tasks.filter((task) => task !== editingTask)
    resetFormState()
    renderTasks()
    taskForm.reset()
    toggleForm()
})

clearCompletedButton.addEventListener('click', () => {
    tasks = tasks.filter((task) => !task.completed)
    renderTasks()
    taskMenu.open = false
})

clearAllButton.addEventListener('click', () => {
    tasks = []
    renderTasks()
    taskMenu.open = false
})