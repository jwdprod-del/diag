import { json, readJson, validateMessages } from '../conversation.mjs'

const permittedOrigins = new Set(['https://diaghunter.fr', 'https://www.diaghunter.fr'])

export async function handleConversation(request, env = process.env, send = fetch) {
  let gateway
  try {
    gateway = new URL(env.DIAG_OLLAMA_GATEWAY_URL)
  } catch {
    return json(503, {message:'La conversation IA est temporairement indisponible.'})
  }
  const token = env.DIAG_OLLAMA_GATEWAY_TOKEN
  if (gateway.protocol !== 'https:' || gateway.username || gateway.password || gateway.search || gateway.hash ||
      gateway.pathname !== '/conversation' || !/^[a-f0-9]{64}$/i.test(token ?? '')) {
    return json(503, {message:'La conversation IA est temporairement indisponible.'})
  }
  if (request.method !== 'POST') return json(405, {message:'Méthode indisponible.'})
  if (!permittedOrigins.has(request.headers.get('origin'))) return json(403, {message:'Origine non autorisée.'})
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return json(415, {message:'Format non pris en charge.'})
  }
  let messages
  try {
    messages = validateMessages(await readJson(request.body))
  } catch {
    return json(400, {message:'Question invalide ou trop longue.'})
  }
  if (!messages) return json(400, {message:'Question invalide ou trop longue.'})
  try {
    const response = await send(gateway, {
      method:'POST',
      headers:{authorization:'Bearer ' + token, 'content-type':'application/json'},
      body:JSON.stringify({messages}),
      signal:AbortSignal.timeout(27_000),
      redirect:'error'
    })
    if (response.status === 429) return json(429, {message:'Le chatbot est occupé. Réessayez dans un instant.'})
    if (response.ok) {
      const reply = await readJson(response.body, 12_288)
      if (typeof reply?.answer === 'string' && reply.answer.trim()) return json(200, {answer:reply.answer.trim().slice(0,900)})
    }
  } catch {
    // Network failures and provider details stay on the server side.
  }
  return json(503, {message:'La conversation IA est temporairement indisponible.'})
}

export default {fetch: request => handleConversation(request)}
