import { fields, maxBytes, maxFiles } from '../fields.mjs'

const destination = 'contact@diaghunter.fr'
const extensions = {pdf:'%PDF-', png:'89504e470d0a1a0a', jpg:'ffd8ff', jpeg:'ffd8ff'}
const emailAddress = /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/u

export async function submit(request, deliver = fetch) {
  const reply = (status, message) => Response.json({message}, {
    status, headers: {'cache-control':'no-store'}
  })
  const { RESEND_API_KEY, QUOTE_FROM } = process.env
  if (request.method !== 'POST') return reply(405, 'Méthode indisponible.')
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return reply(403, 'Origine de la demande invalide.')
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data;')) return reply(415, 'Format de formulaire invalide.')
  if (Number(request.headers.get('content-length')) > maxBytes + 100_000) return reply(413, 'Les documents dépassent la limite autorisée.')

  const reader = request.body?.getReader()
  if (!reader) return reply(400, 'Formulaire vide.')
  const chunks = []
  let bytes = 0
  let data
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > maxBytes + 100_000) {
        await reader.cancel()
        return reply(413, 'Les documents dépassent la limite autorisée.')
      }
      chunks.push(value)
    }
    data = await new Response(Buffer.concat(chunks), {
      headers: {'content-type':request.headers.get('content-type')}
    }).formData()
  } catch {
    return reply(400, 'Le formulaire est illisible. Veuillez réessayer.')
  }
  if (data.get('site_web')) return reply(400, 'La demande a été rejetée.')

  const lines = []
  const values = {}
  for (const [name, label, limit, required, type, options] of fields) {
    const raw = data.get(name)
    const value = typeof raw === 'string' ? raw.trim() : ''
    if ((required && !value) || value.length > limit || (type === 'select' && value && !options.includes(value))) {
      return reply(400, 'Vérifiez le champ « ' + label + ' ».')
    }
    values[name] = value
    lines.push(label + ' : ' + (type === 'checkbox' ? (value === 'oui' ? 'Oui' : 'Non') : value || 'Non renseigné'))
  }
  if (!emailAddress.test(values.email) || !/^\d{5}$/.test(values.postal)) {
    return reply(400, 'Vérifiez votre adresse e-mail et le code postal du chantier.')
  }

  const files = data.getAll('pieces').filter(file => typeof file === 'string' || file.size > 0)
  if (files.length > maxFiles || files.reduce((total, file) => total + (file.size ?? 0), 0) > maxBytes) {
    return reply(413, 'Joignez jusqu’à 5 fichiers pour un total de 4 Mo.')
  }
  const attachments = []
  for (const file of files) {
    if (typeof file === 'string') return reply(400, 'Pièce jointe invalide.')
    const extension = file.name.split('.').pop().toLowerCase()
    const signature = Object.hasOwn(extensions, extension) ? extensions[extension] : ''
    const content = Buffer.from(await file.arrayBuffer())
    if (!signature || !content.subarray(0,8).toString(extension === 'pdf' ? 'ascii' : 'hex').startsWith(signature)) {
      return reply(400, 'Les pièces jointes doivent être au format PDF, JPG ou PNG.')
    }
    const filename = file.name.replace(/[^\p{L}\p{N}._ -]/gu, '_').slice(-110)
    attachments.push({ filename, content:content.toString('base64') })
  }
  if (!RESEND_API_KEY || !QUOTE_FROM) return reply(503, 'L’envoi est indisponible. Écrivez à ' + destination + '.')
  try {
    const response = await deliver('https://api.resend.com/emails', {
      method:'POST',
      headers:{authorization:'Bearer ' + RESEND_API_KEY, 'content-type':'application/json'},
      body:JSON.stringify({
        from:QUOTE_FROM, to:[destination], reply_to:values.email,
        subject:'Demande de devis — ' + values.mission + (values.visite === 'oui' ? ' — visite préalable' : ''),
        text:lines.join('\n\n'), attachments
      }),
      signal:AbortSignal.timeout(12_000)
    })
    if (response.ok) return reply(200, 'Votre demande a bien été envoyée à Diag Hunter.')
  } catch {
    // The browser keeps the form available so the visitor can retry.
  }
  return reply(502, 'L’envoi a échoué. Réessayez ou écrivez à ' + destination + '.')
}

export default {
  fetch(request) {
    return submit(request)
  }
}
