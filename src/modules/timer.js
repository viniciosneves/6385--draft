const timeDisplay = document.querySelector('.timer-card__time')
const startButton = document.querySelector('.timer-card__form .button')
const startButtonIcon = startButton.querySelector('.icon')

const FOCUS_TIME = 25
const SHORT_BREAK_TIME = 5
const LONG_BREAK_TIME = 15

const modeTimes = {
  '1': FOCUS_TIME,
  '2': SHORT_BREAK_TIME,
  '3': LONG_BREAK_TIME,
}

let isRunning = false

function formatTime(minutes) {
  const date = new Date(minutes * 60 * 1000)
  return date.toLocaleTimeString('pt-BR', {
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'UTC',
  })
}

function toggleStartButton() {
  isRunning = !isRunning
  startButtonIcon.classList.toggle('icon--play', !isRunning)
  startButtonIcon.classList.toggle('icon--pause', isRunning)
  startButton.lastChild.textContent = isRunning ? ' Pausar' : ' Começar'
}

startButton.addEventListener('click', () => {
  toggleStartButton() 
  handleTimer()
})

resetTimer('1')

function handleTimer() {
  let seconds  = 0
  setInterval(() => {
    console.log('Contando...', seconds)
    seconds++
  }, 1000)
}

export function resetTimer(mode) {
  const minutes = modeTimes[mode]
  timeDisplay.textContent = formatTime(minutes)
}