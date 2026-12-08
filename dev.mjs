import { Readable } from 'node:stream'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import handler from './api/devis.js'

const root = resolve('dist')
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.webp':'image/webp', '.png':'image/png', '.xml':'application/xml', '.txt':'text/plain' }
createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname
  if (pathname === '/api/devis') {
    const isPost = req.method === 'POST'
    const request = new Request('http://' + req.headers.host + pathname, {
      method:req.method, headers:req.headers, body:isPost ? Readable.toWeb(req) : undefined, duplex:'half'
    })
    const response = await handler.fetch(request)
    res.writeHead(response.status, Object.fromEntries(response.headers))
    return res.end(await response.text())
  }
  const page = pathname === '/' ? '/index.html' : pathname
  const file = resolve(root, '.' + page + (extname(page) ? '' : '.html'))
  try {
    if (!file.startsWith(root + sep)) throw new Error('Invalid path')
    const body = await readFile(file)
    res.setHeader('content-type', mime[extname(file)] ?? 'application/octet-stream')
    res.end(body)
  } catch {
    res.writeHead(404, {'content-type':'text/html; charset=utf-8'})
    res.end(await readFile(resolve(root,'404.html')))
  }
}).listen(Number(process.env.PORT ?? 3000), () => console.log('http://localhost:' + (process.env.PORT ?? 3000)))
