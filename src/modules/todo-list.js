const taskForm = document.querySelector('.task-form')
const taskInput = document.querySelector('#task-input')
const taskList = document.querySelector('.task-list')
const addTaskButton = document.querySelector('.add-task-button')
const taskMenu = document.querySelector('.task-menu')
const clearCompletedButton = document.querySelector('#clear-completed')
const clearAllButton = document.querySelector('#clear-all')
const cancelButton = document.querySelector('.task-form button[type="reset"]')

function toggleForm() {
    taskForm.hidden = !taskForm.hidden
    addTaskButton.hidden = !taskForm.hidden
}

addTaskButton.addEventListener('click', toggleForm)

cancelButton.addEventListener('click', () => {
    taskForm.reset()
    toggleForm()
})

let tasks = [
    { id: 1, description: 'Tarefa concluída', completed: true },
    { id: 2, description: 'Tarefa pendente', completed: false },
    { id: 3, description: 'Tarefa pendente', completed: false }
]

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

    const editIcon = document.createElement('span')
    editIcon.classList.add('icon', 'icon--edit', 'icon--lg')
    editIcon.setAttribute('aria-hidden', 'true')

    statusButton.appendChild(statusIcon)
    editButton.appendChild(editIcon)
    item.appendChild(statusButton)
    item.appendChild(description)
    item.appendChild(editButton)

    console.log(item)

    taskList.appendChild(item)
}

tasks.forEach((task) => createTaskElement(task))

taskForm.addEventListener('submit', (e) => {
  e.preventDefault()

    const formData = new FormData(taskForm)
    const task = {
        id: Date.now(),
        description: formData.get('task'),
        completed: false
    }
    tasks.push(task)
    renderTask(task)
    taskForm.reset()
    toggleForm()
})

function renderTask(task) {
    taskList.innerHTML += `
        <li class="task-list__item">
          <button type="button" class="task-list__status" aria-pressed="false"
            aria-label="Marcar tarefa como concluída">
            <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="12" cy="12" r="12" />
              <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" />
            </svg>
          </button>
          <p class="task-list__description">${task.description}</p>
          <button type="button" class="task-list__edit" aria-label="Editar tarefa">
            <span class="icon icon--edit icon--lg" aria-hidden="true"></span>
          </button>
        </li>
    `
}

clearCompletedButton.addEventListener('click', () => {
    tasks = tasks.filter((task) => !task.completed)
    taskList.querySelectorAll('.task-list__item--complete').forEach((item) => item.remove())
    taskMenu.open = false
})

clearAllButton.addEventListener('click', () => {
    tasks = []
    taskList.innerHTML = ''
    taskMenu.open = false
})