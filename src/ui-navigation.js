const destinations = /** @type {HTMLButtonElement[]} */ (
  Array.from(document.querySelectorAll('.navigation-destination'))
)
const sidebar = /** @type {HTMLElement|null} */ (document.querySelector('#sidebar'))
const tutorialMenu = /** @type {HTMLDivElement|null} */ (document.querySelector('#tutorialLanguageMenu'))
const tutorialButton = destinations.find((button) => button.dataset.destination === 'tutorial')
try {
  if (tutorialButton) tutorialButton.hidden = localStorage.getItem('stardrift.hide-tutorial-button') === 'true'
} catch {
  // Keep the tutorial button visible when local storage is unavailable.
}
const tutorialLanguages = /** @type {HTMLButtonElement[]} */ (
  Array.from(document.querySelectorAll('[data-tutorial-language]'))
)

function closeTutorialMenu() {
  if (tutorialMenu) tutorialMenu.hidden = true
  tutorialButton?.setAttribute('aria-expanded', 'false')
  tutorialButton?.classList.remove('active')
}

/** @param {string} destination */
function activateDestination(destination) {
  const alreadyOpen = document.body.dataset.activeDestination === destination
    && sidebar?.classList.contains('is-open')

  if (destination === 'tutorial') {
    const opening = tutorialMenu?.hidden ?? true
    closePanel()
    closeTutorialMenu()
    if (opening && tutorialMenu) {
      tutorialMenu.hidden = false
      tutorialButton?.setAttribute('aria-expanded', 'true')
      tutorialButton?.classList.add('active')
      const preferred = (() => {
        try { return localStorage.getItem('stardrift.language') || 'en' } catch { return 'en' }
      })()
      tutorialLanguages.forEach((choice) => choice.setAttribute('aria-pressed', String(choice.dataset.tutorialLanguage === preferred)))
    }
    return
  }

  if (alreadyOpen) {
    closePanel()
    return
  }

  closeTutorialMenu()
  document.body.classList.add('storybook-panel-open')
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
  document.dispatchEvent(new CustomEvent('stardrift:destination-opened', {
    detail: { destination },
  }))
}

/** Close the contextual panel and clear the selected destination. */
function closePanel() {
  document.body.classList.remove('storybook-panel-open')
  closeTutorialMenu()
  sidebar?.classList.remove('is-open')
  sidebar?.setAttribute('aria-hidden', 'true')
  delete document.body.dataset.activeDestination
  document.dispatchEvent(new CustomEvent('stardrift:panel-closed'))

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

for (const button of tutorialLanguages) {
  button.addEventListener('click', () => {
    const language = button.dataset.tutorialLanguage
    if (!language) return
    tutorialLanguages.forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)))
    closeTutorialMenu()
    document.dispatchEvent(new CustomEvent('stardrift:open-tutorial', { detail: { language } }))
  })
}
