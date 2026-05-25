import { resetTimer } from './timer.js'

const focusButton = document.querySelector('#focus')
const shortBreakButton = document.querySelector('#short-break')
const longBreakButton = document.querySelector('#long-break')
const banner = document.querySelector('.banner img')
const bannerTitleText = document.querySelector('.banner__title-text')
const bannerTitleHighlight = document.querySelector('.banner__title--highlight')

const buttons = [focusButton, shortBreakButton, longBreakButton]

const modesContent = {
  '1': {
    title: 'Otimize sua produtividade,',
    highlight: 'mergulhe no que importa',
  },
  '2': {
    title: 'Que tal dar uma respirada?',
    highlight: 'Faça uma pausa curta!',
  },
  '3': {
    title: 'Hora de voltar à superfície.',
    highlight: 'Faça uma pausa longa.',
  },
}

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

  const content = modesContent[mode]
  bannerTitleText.textContent = content.title
  bannerTitleHighlight.textContent = content.highlight

  resetTimer(mode)
}

focusButton.addEventListener('click', changeMode)
shortBreakButton.addEventListener('click', changeMode)
longBreakButton.addEventListener('click', changeMode)
