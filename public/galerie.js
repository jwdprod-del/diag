const dialog = document.querySelector('.gallery-dialog')
if (dialog && typeof dialog.showModal === 'function') {
  const fullImage = dialog.querySelector('img')
  const caption = dialog.querySelector('p')
  dialog.querySelector('button').addEventListener('click', () => dialog.close())
  for (const card of document.querySelectorAll('.gallery-card')) {
    const image = card.querySelector('img')
    const button = card.querySelector('button')
    button.hidden = false
    button.addEventListener('click', () => {
      fullImage.src = image.currentSrc || image.src
      fullImage.alt = image.alt
      caption.textContent = card.querySelector('h2').textContent
      dialog.showModal()
    })
  }
}
