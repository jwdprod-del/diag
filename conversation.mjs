export const maxRequestBytes = 32_768
export const maxMessageLength = 480
export const maxHistory = 7

export function json(status, data) {
  return Response.json(data, {status, headers: {'cache-control':'no-store'}})
}

export async function readJson(body, limit = maxRequestBytes) {
  const reader = body?.getReader()
  if (!reader) throw new Error('Empty body')
  let size = 0
  const decoder = new TextDecoder()
  let text = ''
  while (true) {
    const {value, done} = await reader.read()
    if (done) return JSON.parse(text + decoder.decode())
    size += value.byteLength
    if (size > limit) {
      await reader.cancel()
      throw new Error('Body too large')
    }
    text += decoder.decode(value, {stream:true})
  }
}

export function validateMessages(data) {
  if (!Array.isArray(data?.messages) || !data.messages.length || data.messages.length > maxHistory) return null
  const messages = []
  for (const candidate of data.messages) {
    if (!candidate || !['user','assistant'].includes(candidate.role) || typeof candidate.content !== 'string') return null
    const content = candidate.content.trim()
    const maxLength = candidate.role === 'user' ? maxMessageLength : 900
    if (!content || content.length > maxLength) return null
    if (messages.at(-1)?.role === candidate.role) return null
    messages.push({role:candidate.role, content})
  }
  return messages[0].role === 'user' && messages.at(-1).role === 'user' ? messages : null
}
