const form = document.querySelector('#orientation-form')
if (form) {
  const thread = document.querySelector('#orientation-thread')
  const field = form.elements.question
  const status = document.querySelector('#conversation-status')
  const submit = form.querySelector('button[type="submit"]')
  const template = document.querySelector('#chat-topic-data')
  const topics = [...(template?.content ?? document).querySelectorAll('[data-orientation-topic]')]
  const topicById = new Map(topics.map(topic => [topic.id, topic]))
  const overlay = form.closest('.chat-overlay')
  if (overlay) {
    const summary = overlay.querySelector('summary')
    const close = overlay.querySelector('[data-chat-close]')
    const dismiss = () => {
      overlay.open = false
      summary.focus()
    }
    close.hidden = false
    close.addEventListener('click', dismiss)
    overlay.addEventListener('keydown', event => {
      if (event.key === 'Escape' && overlay.open) {
        event.preventDefault()
        dismiss()
      }
    })
  }
  const history = []
  let pending = false
  const words = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[a-z0-9]+/g) ?? []
  const keywords = topics.map(topic => new Set(words(topic.dataset.orientationTopic)))

  function addMessage(author, text, link) {
    const message = document.createElement('p')
    const name = document.createElement('strong')
    name.textContent = author
    message.append(name, document.createTextNode(text))
    if (link) {
      const action = document.createElement('a')
      action.href = link.getAttribute('href')
      action.textContent = link.textContent
      message.append(document.createElement('br'), action)
    }
    thread.append(message)
    while (thread.children.length > 12) thread.firstElementChild.remove()
    if (overlay) thread.scrollTop = thread.scrollHeight
    else message.scrollIntoView({block:'nearest'})
  }

  function showTopic(topic) {
    if (topic) {
      addMessage('Guide Diag Hunter', topic.querySelector('p').textContent, topic.querySelector('a'))
    } else {
      addMessage('Guide Diag Hunter', 'Choisissez un sujet ci-dessous pour trouver la prestation et les documents à préparer.')
    }
  }

  for (const button of document.querySelectorAll('[data-topic-button]')) {
    button.hidden = false
    button.addEventListener('click', () => {
      if (pending) return
      addMessage('Vous', button.textContent)
      showTopic(topicById.get(button.dataset.topicButton))
    })
  }
  form.addEventListener('submit', async event => {
    event.preventDefault()
    const question = field.value.trim()
    if (!question || pending) return
    pending = true
    submit.disabled = true
    field.value = ''
    addMessage('Vous', question)
    status.textContent = 'Réponse en cours…'
    const message = {role:'user', content:question}
    try {
      const response = await fetch('/api/conversation', {
        method:'POST',
        headers:{'content-type':'application/json'},
        body:JSON.stringify({messages:[...history, message]}),
        signal:AbortSignal.timeout(30_000)
      })
      const data = await response.json()
      if (!response.ok || typeof data.answer !== 'string' || !data.answer.trim()) {
        throw new Error(response.status === 429 ? 'Le chatbot est occupé.' : 'La conversation IA est temporairement indisponible.')
      }
      addMessage('Assistant IA Diag Hunter', data.answer)
      history.push(message, {role:'assistant', content:data.answer})
      if (history.length > 6) history.splice(0, 2)
      status.textContent = ''
    } catch (error) {
      status.textContent = error.message === 'Le chatbot est occupé.'
        ? 'Le chatbot est occupé. Voici une orientation à partir du guide.'
        : 'La conversation IA est indisponible. Voici une orientation à partir du guide.'
      const terms = new Set(words(question))
      const scores = keywords.map(key => [...terms].reduce((score, word) => score + Number(key.has(word)), 0))
      const score = Math.max(...scores)
      const best = scores.indexOf(score)
      showTopic(score > 0 && best === scores.lastIndexOf(score) ? topics[best] : undefined)
    } finally {
      pending = false
      submit.disabled = false
    }
  })
  form.hidden = false
}
