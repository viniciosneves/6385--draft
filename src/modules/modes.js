const focusButton = document.querySelector('#focus')
const shortBreakButton = document.querySelector('#short-break')
const longBreakButton = document.querySelector('#long-break')
const banner = document.querySelector('.banner img')

const buttons = [focusButton, shortBreakButton, longBreakButton]

function changeMode(event) {
  const clickedButton = event.currentTarget
  const mode = clickedButton.dataset.mode

  buttons.forEach((button) => {
    button.classList.remove('timer-card__tab--active')
    button.setAttribute('aria-selected', 'false')
    button.disabled = false
  })

  clickedButton.classList.add('timer-card__tab--active')
  clickedButton.setAttribute('aria-selected', 'true')
  clickedButton.disabled = true

  document.body.dataset.mode = mode
  banner.src = `/mode-${mode}.png`
}

focusButton.addEventListener('click', changeMode)
shortBreakButton.addEventListener('click', changeMode)
longBreakButton.addEventListener('click', changeMode)
