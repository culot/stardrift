const destinations = /** @type {HTMLButtonElement[]} */ (
  Array.from(document.querySelectorAll('.navigation-destination'))
)
const sidebar = document.querySelector('#sidebar')

/** @param {string} destination */
function activateDestination(destination) {
  const alreadyOpen = document.body.dataset.activeDestination === destination
    && sidebar?.classList.contains('is-open')

  if (destination === 'tutorial') {
    closePanel()
    document.dispatchEvent(new CustomEvent('stardrift:open-tutorial'))
    return
  }

  if (destination !== 'tutorial') {
    document.dispatchEvent(new CustomEvent('stardrift:close-tutorial'))
  }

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
  delete document.body.dataset.activeDestination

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


closePanel()
