const taskForm = document.querySelector('.task-form')
const taskInput = document.querySelector('#task-input')
const taskList = document.querySelector('.task-list')
const addTaskButton = document.querySelector('.add-task-button')

const tasks = []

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
})

const editButtons = document.querySelectorAll('.task-list__edit')
editButtons.forEach((button) => {
    button.addEventListener('click', () => {
        console.log(button)
    })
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