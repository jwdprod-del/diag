const form = document.querySelector('#orientation-form')
if (form) {
  const thread = document.querySelector('#orientation-thread')
  const field = form.elements.question
  const topics = [...document.querySelectorAll('[data-orientation-topic]')]
  const words = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[a-z0-9]+/g) ?? []
  const keywords = topics.map(topic => new Set(words(topic.dataset.orientationTopic)))

  function addMessage(author, text, link) {
    const message = document.createElement('p')
    const name = document.createElement('strong')
    name.textContent = author + ' '
    message.append(name, document.createTextNode(text))
    if (link) {
      const action = document.createElement('a')
      action.href = link.getAttribute('href')
      action.textContent = link.textContent
      message.append(document.createElement('br'), action)
    }
    thread.append(message)
    while (thread.children.length > 12) thread.firstElementChild.remove()
  }

  function reply(question, topic) {
    addMessage('Vous', question)
    if (topic) {
      addMessage('Diag Hunter', topic.querySelector('p').textContent, topic.querySelector('a'))
    } else {
      addMessage('Diag Hunter', 'Choisissez un sujet ci-dessous ou précisez votre question avec le nom du diagnostic ou le type de travaux.')
    }
    thread.lastElementChild.scrollIntoView({block:'nearest'})
  }

  for (const button of document.querySelectorAll('[data-topic-button]')) {
    button.hidden = false
    button.addEventListener('click', () => reply(button.textContent, document.getElementById(button.dataset.topicButton)))
  }
  form.addEventListener('submit', event => {
    event.preventDefault()
    const question = field.value.trim()
    if (!question) return
    const terms = new Set(words(question))
    const scores = keywords.map(key => [...terms].reduce((score, word) => score + Number(key.has(word)), 0))
    const score = Math.max(...scores)
    const best = scores.indexOf(score)
    reply(question, score > 0 && best === scores.lastIndexOf(score) ? topics[best] : undefined)
    field.value = ''
  })
  form.hidden = false
}
