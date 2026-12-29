const destinations = /** @type {HTMLButtonElement[]} */ (
  Array.from(document.querySelectorAll('.navigation-destination'))
)
const sidebar = document.querySelector('#sidebar')
const closeButton = document.querySelector('#panelClose')

/** @param {string} destination */
function activateDestination(destination) {
  const alreadyOpen = document.body.dataset.activeDestination === destination
    && sidebar?.classList.contains('is-open')

  if (alreadyOpen) {
    closePanel()
    return
  }

  document.body.dataset.activeDestination = destination
  sidebar?.classList.add('is-open')
  sidebar?.setAttribute('aria-hidden', 'false')

  for (const button of destinations) {
    const active = button.dataset.destination === destination
    button.classList.toggle('active', active)
    if (active) button.setAttribute('aria-expanded', 'true')
    else button.setAttribute('aria-expanded', 'false')
  }

  sidebar?.scrollTo({ top: 0, behavior: 'smooth' })
}

/** Close the contextual panel and clear the selected destination. */
function closePanel() {
  sidebar?.classList.remove('is-open')
  sidebar?.setAttribute('aria-hidden', 'true')

  for (const button of destinations) {
    button.classList.remove('active')
    button.setAttribute('aria-expanded', 'false')
  }
}

for (const button of destinations) {
  button.addEventListener('click', () => {
    const destination = button.dataset.destination
    if (destination) activateDestination(destination)
  })
}

closeButton?.addEventListener('click', closePanel)

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePanel()
})

closePanel()
