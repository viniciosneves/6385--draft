const timeDisplay = document.querySelector('.timer-card__time')
const startButton = document.querySelector('.timer-card__form .button')
const startButtonIcon = startButton.querySelector('.icon')
const audio = new Audio('/sounds/ta-da.mp3')

const FOCUS_TIME = 25
const SHORT_BREAK_TIME = 5
const LONG_BREAK_TIME = 15
// const FOCUS_TIME = 25 * 60
// const SHORT_BREAK_TIME = 5 * 60
// const LONG_BREAK_TIME = 15 * 60

const modeTimes = {
  '1': FOCUS_TIME,
  '2': SHORT_BREAK_TIME,
  '3': LONG_BREAK_TIME,
}

let intervalId = null
let remainingSeconds = 0
let currentMode = '1'

function formatTime(seconds) {
  console.group('Timer')
  const date = new Date(seconds * 1000)
  console.log(date.toLocaleDateString('pt-BR'), date.toLocaleTimeString('pt-BR'))
  console.groupEnd()
  return date.toLocaleTimeString('pt-BR', {
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'UTC',
  })
}

function startTimer() {
  intervalId = setInterval(() => {
    remainingSeconds--
    timeDisplay.textContent = formatTime(remainingSeconds)
    if (remainingSeconds <= 0) {
      audio.play()
      resetTimer(currentMode)
    }
  }, 1000)
  startButtonIcon.classList.replace('icon--play', 'icon--pause')
  startButton.lastChild.textContent = ' Pausar'
}

function pauseTimer() {
  clearInterval(intervalId)
  intervalId = null
  startButtonIcon.classList.replace('icon--pause', 'icon--play')
  startButton.lastChild.textContent = ' Começar'
}

startButton.addEventListener('click', () => {
  if (intervalId) {
    pauseTimer()
  } else {
    startTimer()
  }
})

export function resetTimer(mode) {
  pauseTimer()
  remainingSeconds = modeTimes[mode]
  timeDisplay.textContent = formatTime(remainingSeconds)
}

resetTimer('1')
