const form = document.querySelector('#quote')
if (form) {
  const status = document.querySelector('#status')
  const button = form.querySelector('button[type=submit]')
  const mission = new URLSearchParams(location.search).get('mission')
  if ([...form.elements.mission.options].some(option => option.value === mission)) {
    form.elements.mission.value = mission
  }
  if (new URLSearchParams(location.search).get('visite') === 'oui') form.elements.visite.checked = true

  form.addEventListener('submit', async event => {
    event.preventDefault()
    const files = [...form.elements.pieces.files]
    if (files.length > 5 || files.reduce((sum, file) => sum + file.size, 0) > 4000000) {
      status.dataset.state = 'error'
      status.textContent = 'Vous pouvez joindre jusqu’à 5 fichiers, pour un total de 4 Mo.'
      return
    }
    button.disabled = true
    status.dataset.state = 'pending'
    status.textContent = 'Envoi en cours…'
    try {
      const response = await fetch('/api/devis', {method:'POST', body:new FormData(form)})
      const result = await response.json().catch(() => null)
      status.dataset.state = response.ok ? 'success' : 'error'
      status.textContent = result?.message ?? 'L’envoi a échoué. Vous pouvez nous écrire à contact@diaghunter.fr.'
      if (response.ok) form.reset()
    } catch {
      status.dataset.state = 'error'
      status.textContent = 'Connexion interrompue. Réessayez ou écrivez à contact@diaghunter.fr.'
    } finally {
      button.disabled = false
    }
  })
}
