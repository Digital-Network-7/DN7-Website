// Read-only loopback preview. Requests are restricted to known site files.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { build, manifest } from './build.mjs'

if (process.argv.includes('--dev')) await build()
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
}
const host = '127.0.0.1'
const port = 4174
const files = new Set(manifest)
const send = (res, code) => {
  res.writeHead(code)
  res.end()
}
const server = createServer(async (req, res) => {
  if (!['127.0.0.1:4174', 'localhost:4174'].includes(req.headers.host)) return send(res, 421)
  if (!['GET', 'HEAD'].includes(req.method)) return send(res, 405)
  const path = req.url.split('?')[0]
  if (!path.startsWith('/') || path.startsWith('//')) return send(res, 400)
  let file = path.slice(1)
  if (path.endsWith('/')) file += 'index.html'
  if (!files.has(file)) return send(res, 404)
  try {
    const body = await readFile('dist/' + file)
    res.writeHead(200, {
      'Content-Type': types[extname(file)],
      'Content-Length': body.length,
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
    })
    res.end(req.method === 'HEAD' ? undefined : body)
  } catch {
    send(res, 404)
  }
})
server.listen(port, host, () => console.log('DN7 preview at http://' + host + ':' + port))
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => server.close())
