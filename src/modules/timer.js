const timeDisplay = document.querySelector('.timer-card__time')
const startButton = document.querySelector('.timer-card__form .button')

const FOCUS_TIME = 25
const SHORT_BREAK_TIME = 5
const LONG_BREAK_TIME = 15

function formatTime(minutes) {
  const date = new Date(minutes * 60 * 1000)
  return date.toLocaleTimeString('pt-BR', {
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'UTC',
  })
}

timeDisplay.textContent = formatTime(FOCUS_TIME)