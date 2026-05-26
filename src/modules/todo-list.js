import { getTasks, createTask, updateTask, deleteTask } from './tasks-api.js'

const taskForm = document.querySelector('.task-form')
const taskInput = document.querySelector('#task-input')
const taskList = document.querySelector('.task-list')
const addTaskButton = document.querySelector('.add-task-button')
const taskMenu = document.querySelector('.task-menu')
const taskFormLabel = document.querySelector('.task-form__label')
const deleteButton = document.querySelector('#delete-task')

let tasks = []
let editingTask = null

function toggleForm() {
    taskForm.hidden = !taskForm.hidden
    addTaskButton.hidden = !taskForm.hidden
}

function resetFormState() {
    editingTask = null
    taskFormLabel.textContent = 'Adicionando tarefa'
    deleteButton.hidden = true
}

function findTask(trigger) {
    const id = Number(trigger.dataset.taskId)
    return tasks.find((task) => task.id === id)
}

const actions = {
    'open-form': () => {
        toggleForm()
    },
    'cancel-form': () => {
        taskForm.reset()
        resetFormState()
        toggleForm()
    },
    'delete-task': async () => {
        await deleteTask(editingTask.id)
        resetFormState()
        await loadTasks()
        taskForm.reset()
        toggleForm()
    },
    'clear-completed': async () => {
        const completed = tasks.filter((task) => task.completed)
        await Promise.all(completed.map((task) => deleteTask(task.id)))
        await loadTasks()
        taskMenu.open = false
    },
    'clear-all': async () => {
        await Promise.all(tasks.map((task) => deleteTask(task.id)))
        await loadTasks()
        taskMenu.open = false
    },
    'toggle-task': async (trigger) => {
        const task = findTask(trigger)
        await updateTask(task.id, { completed: !task.completed })
        await loadTasks()
    },
    'edit-task': (trigger) => {
        const task = findTask(trigger)
        editingTask = task
        taskInput.value = task.description
        taskFormLabel.textContent = 'Editando tarefa'
        deleteButton.hidden = false
        if (taskForm.hidden) {
            toggleForm()
        }
    }
}

document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-action]')
    if (!trigger) return
    const handler = actions[trigger.dataset.action]
    if (!handler) return
    handler(trigger)
})

function createTaskElement(task) {
    const item = document.createElement('li')
    item.classList.add('task-list__item')
    if (task.completed) {
        item.classList.add('task-list__item--complete')
    }

    const statusButton = document.createElement('button')
    statusButton.type = 'button'
    statusButton.classList.add('task-list__status')
    statusButton.dataset.action = 'toggle-task'
    statusButton.dataset.taskId = task.id
    statusButton.setAttribute('aria-pressed', task.completed)
    statusButton.setAttribute(
        'aria-label',
        task.completed ? 'Marcar tarefa como pendente' : 'Marcar tarefa como concluída'
    )

    const statusIcon = document.createElement('img')
    statusIcon.src = task.completed ? '/icons/check_circle.svg' : '/icons/check_circle_pending.svg'
    statusIcon.alt = ''

    const description = document.createElement('p')
    description.classList.add('task-list__description')
    description.textContent = task.description

    const editButton = document.createElement('button')
    editButton.type = 'button'
    editButton.classList.add('task-list__edit')
    editButton.dataset.action = 'edit-task'
    editButton.dataset.taskId = task.id
    editButton.setAttribute('aria-label', 'Editar tarefa')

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
    console.group('Task list')
    console.time('render')
    taskList.innerHTML = ''
    tasks.forEach((task) => {
        const item = createTaskElement(task)
        taskList.appendChild(item)
    })
    console.table(tasks)
    console.timeEnd('render')
    console.groupEnd()
}

function setLoading(isLoading) {
    addTaskButton.disabled = isLoading
}

async function loadTasks() {
    setLoading(true)
    try {
        tasks = await getTasks()
        renderTasks()
    } finally {
        setLoading(false)
    }
}

loadTasks()

taskForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    const formData = new FormData(taskForm)
    const description = formData.get('task')

    if (editingTask) {
        await updateTask(editingTask.id, { description })
        resetFormState()
        await loadTasks()
        taskForm.reset()
        toggleForm()
    } else {
        await createTask(description)
        resetFormState()
        await loadTasks()
        taskForm.reset()
        toggleForm()
    }
})
