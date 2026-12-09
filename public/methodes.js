for (const image of document.querySelectorAll('[data-protected-image]')) {
  image.addEventListener('contextmenu', event => event.preventDefault())
}
