const form = document.querySelector('#quote')
if (form) {
  const status = document.querySelector('#status')
  const mailCopy = document.querySelector('#mail-copy')
  const mailText = document.querySelector('#mail-text')
  const options = new URLSearchParams(location.search)
  const mission = options.get('mission')
  if ([...form.elements.mission.options].some(option => option.value === mission)) {
    form.elements.mission.value = mission
  }
  form.elements.visite.checked = options.get('visite') === 'oui'

  form.addEventListener('submit', event => {
    event.preventDefault()
    const lines = []
    for (const field of form.querySelectorAll('[data-mail-label]')) {
      const value = field.type === 'checkbox' ? (field.checked ? 'Oui' : 'Non') : field.value.trim()
      if (value) lines.push(field.dataset.mailLabel + ' : ' + value)
    }
    const subject = 'Demande de devis — ' + form.elements.mission.value
    const body = ['Bonjour,', '', 'Je souhaite un devis pour la mission suivante.', '', ...lines, '', 'Cordialement,'].join('\r\n')
    mailText.value = body
    mailCopy.hidden = false
    status.textContent = 'Ajoutez vos pièces jointes dans le brouillon, puis envoyez-le. Si votre messagerie ne s’ouvre pas, copiez le texte ci-dessous et envoyez-le à contact@diaghunter.fr.'
    location.href = form.getAttribute('action') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  })
  form.querySelector('button[type=submit]').disabled = false
}
