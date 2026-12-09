const form = document.querySelector('#quote')
if (form) {
  const status = document.querySelector('#status')
  const mailCopy = document.querySelector('#mail-copy')
  const mailText = document.querySelector('#mail-text')
  const recipient = ['contact', 'diaghunter.fr'].join('@')
  const options = new URLSearchParams(location.search)
  const missions = [...form.querySelectorAll('[name="mission"]')]
  const undetermined = missions.find(mission => mission.value === 'À déterminer')
  for (const mission of missions) {
    mission.checked = mission.value === options.get('mission')
    mission.addEventListener('change', () => {
      if (mission.checked && mission === undetermined) {
        for (const other of missions) {
          if (other !== undetermined) other.checked = false
        }
      } else if (mission.checked) {
        undetermined.checked = false
      }
      missions[0].setCustomValidity('')
    })
  }
  form.elements.visite.checked = options.get('visite') === 'oui'

  for (const panel of form.querySelectorAll('[data-conditional]')) {
    const source = form.elements[panel.dataset.conditional]
    const input = panel.querySelector('input')
    const update = () => {
      const shown = source.value === panel.dataset.value
      panel.hidden = !shown
      input.disabled = !shown
      input.required = shown && input.hasAttribute('data-required')
    }
    source.addEventListener('change', update)
    update()
  }

  form.addEventListener('submit', event => {
    event.preventDefault()
    const selected = missions.filter(mission => mission.checked).map(mission => mission.value)
    if (!selected.length) {
      missions[0].setCustomValidity('Cochez au moins un diagnostic ou « À déterminer ».')
      missions[0].reportValidity()
      return
    }

    const lines = ['Diagnostic demandé : ' + selected.join(', ')]
    for (const field of form.querySelectorAll('[data-mail-label]:not(:disabled)')) {
      const value = field.type === 'checkbox' ? (field.checked ? 'Oui' : 'Non') : field.value.trim()
      if (value) lines.push(field.dataset.mailLabel + ' : ' + value)
    }
    const subject = 'Demande de devis — ' + selected.join(', ')
    const body = ['Bonjour,', '', 'Je souhaite un devis pour la mission suivante.', '', ...lines, '', 'Cordialement,'].join('\r\n')
    mailText.value = body
    mailCopy.hidden = false
    status.textContent = 'Ajoutez vos pièces jointes dans le brouillon, puis envoyez-le. Si votre messagerie ne s’ouvre pas, copiez le texte ci-dessous et envoyez-le à ' + recipient + '.'
    location.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  })
  form.querySelector('button[type=submit]').disabled = false
}

const copyQuote = document.querySelector('#copy-quote')
if (copyQuote) {
  const mailText = document.querySelector('#mail-text')
  const copyStatus = document.querySelector('#copy-status')
  copyQuote.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(mailText.value)
      copyStatus.textContent = 'Texte copié.'
    } catch {
      mailText.focus()
      mailText.select()
      copyStatus.textContent = 'Le texte est sélectionné. Copiez-le depuis votre appareil.'
    }
  })
}
