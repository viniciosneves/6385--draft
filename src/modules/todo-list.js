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
    taskForm.reset()

    console.log(tasks)
})