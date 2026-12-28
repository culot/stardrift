const destinations = [...document.querySelectorAll('.navigation-destination')]

function activateDestination(destination) {
  document.body.dataset.activeDestination = destination

  for (const button of destinations) {
    const active = button.dataset.destination === destination
    button.classList.toggle('active', active)
    if (active) button.setAttribute('aria-current', 'page')
    else button.removeAttribute('aria-current')
  }

  const sidebar = document.querySelector('#sidebar')
  if (sidebar) sidebar.scrollTo({ top: 0, behavior: 'smooth' })
}

for (const button of destinations) {
  button.addEventListener('click', () => {
    const destination = button.dataset.destination
    if (destination) activateDestination(destination)
  })
}

activateDestination('explore')
