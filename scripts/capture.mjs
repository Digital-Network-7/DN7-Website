// Re-render the actual WebApp from public demonstration records. This tool
// does not read any personal session or reuse a screenshot from a workstation.
import { createRequire } from 'node:module'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { manifest } from './build.mjs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import { chromium, expect } from '@playwright/test'

const args = process.argv.slice(2)
const checkOnly = args.at(-1) === '--check'
if (checkOnly) args.pop()
if (args.length > 1 || args[0]?.startsWith('-'))
  throw new Error('Usage: npm run capture -- [path-to-WebApp] [--check]')
const root = resolve(args[0] ?? '../DN7-WebApp')
const previews = new Map()
const source = createRequire(join(root, 'package.json'))
const { build, preview } = await import(pathToFileURL(source.resolve('vite')).href)
const scratch = await mkdtemp(join(tmpdir(), 'dn7-capture-'))
const endpoint = 'wss://relay.example.invalid/ws/v1/terminal'
const origin = 'http://localhost:5173'
const files = 'https://files.example.invalid'
const id = (n) => 'aaababab-1b2b-4c3c-a7a7-' + String(n).padStart(12, '0')
const identity = { id: id(11), name: 'Studio key', username: 'deploy', kind: 'private_key', version: 1 }
const account = { user: { id: id(17), email: 'demo@dn7.example', plan: 'free' }, csrf_token: 'fixture' }
const agentId = id(32)
const metrics = {
  elapsed_ms: 30000,
  cpu_busy_bp: 2480,
  memory: { total_bytes: '17179869184', available_bytes: '10200547328' },
  root_filesystem: {
    total_bytes: '1099511627776',
    used_bytes: '739808116736',
    available_bytes: '359703511040',
  },
  network: {
    received_bytes: '65089231441',
    sent_bytes: '38039956090',
    receive_bps: '18200000',
    send_bps: '2740000',
  },
}

function sources(zh) {
  const devices = ['edge-01', 'web-prod', 'worker-03', 'api-staging', 'cache-dev'].map((name, i) => ({
    id: id(i + 1),
    name,
    version: 1,
    group: i < 3 ? (zh ? '生产环境' : 'Production') : zh ? '开发环境' : 'Development',
    host: '192.0.2.' + (24 + i),
    port: 22,
    tags: i < 3 ? ['Linux', 'Production'] : ['Linux', 'Staging'],
    identity_id: identity.id,
  }))
  return {
    'auth/me': account,
    identities: { items: [identity], next_cursor: null },
    devices: { items: devices, next_cursor: null },
    'agent/devices': {
      enabled: true,
      items: [
        { device_id: id(21), agent_id: agentId, device_name: 'studio-nas', online: true, metrics },
        { device_id: id(22), agent_id: id(33), device_name: 'home-lab', online: false },
      ],
    },
    'agent/routes': {
      items: [
        { device_id: id(21), agent_id: agentId, ready: true },
        { device_id: id(22), agent_id: id(33), ready: false },
      ],
    },
    'transfers/capabilities': {
      items: devices.map((device) => ({
        device_id: device.id,
        identity_id: identity.id,
        device_version: 1,
        identity_version: 1,
        relay_origin: files,
        operations: ['list', 'download', 'upload'],
        max_bytes: '67108864',
      })),
    },
    'sessions/capabilities': {
      items: devices.map((device) => ({
        device_id: device.id,
        identity_id: identity.id,
        device_version: 1,
        identity_version: 1,
        relay_url: endpoint,
      })),
    },
  }
}

// Model a previously reviewed demonstration binding. Only this in-memory
// public example has a trusted state. Never approve a real host from a preview.
function review(device) {
  const bytes = createHash('sha256')
    .update('DN7 website fixture ' + device.id)
    .digest('base64')
  return {
    version: 1,
    source: 'operator',
    state: 'trusted',
    previous: null,
    target: {
      device_id: device.id,
      device_version: device.version,
      identity_id: identity.id,
      identity_version: identity.version,
      host: device.host,
      port: device.port,
      algorithm: 'ssh-ed25519',
      fingerprint: 'SHA256:' + bytes.slice(0, -1),
    },
  }
}

function output(host, narrow) {
  const prompt = '\u001b[32mdeploy@' + host + '\u001b[0m:\u001b[34m~\u001b[0m$ '
  const lines = [
    prompt + 'uname -srm',
    'Linux 6.8.0-55-generic x86_64',
    '',
    prompt + 'uptime -p',
    'up 12 days, 4 hours, 27 minutes',
    '',
    prompt + 'df -h /',
    narrow ? 'Filesystem    Size Used Avail Use%' : 'Filesystem      Size  Used Avail Use% Mounted on',
    narrow ? '/dev/vda1      80G  19G   61G  24%' : '/dev/vda1        80G   19G   61G  24% /',
    '',
    ...(narrow ? [] : [prompt + 'systemctl is-active nginx', '\u001b[32mactive\u001b[0m', '']),
    prompt + 'date -u',
    'Wed Dec 23 08:30:00 UTC 2026',
    '',
    prompt,
  ]
  return Buffer.from(lines.join('\r\n'))
}

async function capture(browser, lang, narrow) {
  const zh = lang === 'zh'
  const ctx = await browser.newContext({
    locale: zh ? 'zh-CN' : 'en-US',
    deviceScaleFactor: 2,
    viewport: narrow ? { width: 398, height: 510 } : { width: 1080, height: 620 },
    serviceWorkers: 'block',
  })
  try {
    const data = sources(zh)
    const pending = new Map()
    const listing = new Set()
    const entries = [
      { kind: 'directory', name: zh ? '发布包' : 'releases' },
      { kind: 'directory', name: zh ? '运行报告' : 'reports' },
      { kind: 'file', name: 'deploy.yaml', bytes: '3584' },
      { kind: 'file', name: 'edge-01.log', bytes: '1360486' },
      ...(narrow ? [] : [{ kind: 'file', name: 'readme.md', bytes: '2048' }]),
    ]
    let seq = 100
    const unexpected = []
    await ctx.addInitScript(
      (lang) => localStorage.setItem('dn7.language', lang === 'zh' ? 'zh-CN' : 'en'),
      lang,
    )
    await ctx.route('**/*', async (route) => {
      const url = new URL(route.request().url())
      if (url.origin === files && listing.has(url.pathname)) {
        const headers = {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'GET, OPTIONS',
          'Access-Control-Allow-Headers': 'Authorization',
        }
        if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
        if (route.request().method() === 'GET') {
          listing.delete(url.pathname)
          return route.fulfill({
            json: { transfer_id: url.pathname.split('/').at(-1), entries },
            headers,
          })
        }
      }
      if (url.origin !== origin) {
        unexpected.push('external')
        return route.abort()
      }
      if (!url.pathname.startsWith('/api/')) return route.continue()
      const path = url.pathname.slice('/api/v1/'.length)
      if (route.request().method() === 'GET' && !url.search) {
        if (Object.hasOwn(data, path)) return route.fulfill({ json: data[path] })
        const device = data.devices.items.find((entry) => path === 'host-keys/' + entry.id)
        if (device) {
          return route.fulfill({
            json: review(device),
            headers: { 'Cache-Control': 'no-store', ETag: '"1"' },
          })
        }
      }
      if (path === 'transfers' && route.request().method() === 'POST') {
        const request = route.request().postDataJSON()
        if (request.operation !== 'list' || request.path !== '') {
          unexpected.push('file change')
          return route.abort()
        }
        const transfer_id = id(seq++)
        const path = '/transfer/v1/list/' + transfer_id
        listing.add(path)
        return route.fulfill({
          status: 201,
          json: {
            transfer_id,
            operation: 'list',
            ticket: 'dn7f1_' + 'A'.repeat(43),
            relay_url: files + path,
            expires_at: '2099-01-01T00:00:00.000Z',
          },
        })
      }
      if (path === 'sessions' && route.request().method() === 'POST') {
        const request = route.request().postDataJSON()
        const session_id = id(seq++)
        pending.set(session_id, request)
        return route.fulfill({
          status: 201,
          json: {
            session_id,
            relay_url: endpoint,
            ticket: 'fixture',
            expires_at: '2099-01-01T00:00:00.000Z',
          },
        })
      }
      if (path.startsWith('sessions/') && route.request().method() === 'DELETE')
        return route.fulfill({ status: 204 })
      unexpected.push('route')
      return route.abort()
    })
    await ctx.routeWebSocket('**/*', (socket) => {
      if (socket.url() !== endpoint) {
        unexpected.push('socket')
        return socket.close()
      }
      socket.onMessage((raw) => {
        if (typeof raw !== 'string') return
        const message = JSON.parse(raw)
        if (message.type !== 'session.attach') return
        const { session_id } = message.payload
        const request = pending.get(session_id)
        const device = data.devices.items.find((entry) => entry.id === request.device_id)
        socket.send(
          JSON.stringify({
            v: 1,
            type: 'session.ready',
            request_id: message.request_id,
            payload: { session_id, ...request.terminal, output_window_bytes: 262144 },
          }),
        )
        socket.send(output(device.name, narrow))
      })
    })
    const page = await ctx.newPage()
    page.setDefaultTimeout(7000)
    page.on('pageerror', () => unexpected.push('render'))
    await page.goto(origin)
    const button = (name) => page.getByRole('button', { name, exact: true })
    const show = async (name) => {
      if (narrow && !(await page.locator('.browser:visible').count()))
        await button(zh ? '显示列表' : 'Show list').click()
      await page.locator('.node').filter({ hasText: name }).click()
    }
    async function shot(view) {
      await page.evaluate(async () => {
        await globalThis.document.fonts.ready
      })
      const name = 'assets/preview/' + lang + '-' + view + (narrow ? '-small' : '') + '.png'
      expect(previews.has(name)).toBe(false)
      const image = await page.screenshot({ animations: 'disabled', caret: 'hide' })
      const { width, height } = page.viewportSize()
      expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([width * 2, height * 2])
      previews.set(name, image)
    }
    await expect(button(zh ? '连接' : 'Connect')).toBeVisible()
    const checked = page.locator('.host-review.trusted')
    await expect(checked).toContainText(review(data.devices.items[0]).target.fingerprint)
    if (narrow) {
      await button(zh ? '显示列表' : 'Show list').click()
      await page
        .locator('.browser .branch')
        .filter({ hasText: zh ? '开发环境' : 'Development' })
        .click()
      await expect(page.locator('.browser .node[aria-current]')).toHaveText(/edge-01/)
      await expect(page.locator('.browser .node[aria-current]')).toBeInViewport({ ratio: 1 })
    }
    await shot('devices')
    await show('studio-nas')
    await expect(page.getByRole('main')).toContainText('18.2 Mbit/s')
    await expect(page.locator('.agent-standby')).toHaveText(zh ? '待命已确认' : 'Standby confirmed')
    await shot('agent')
    for (const host of narrow ? ['edge-01'] : ['worker-03', 'edge-01']) {
      await show(host)
      await button(zh ? '连接' : 'Connect').click()
      await expect(page.locator('.shell-session:visible .xterm-rows')).toContainText('deploy@' + host)
    }
    const matchesTheme = await page
      .locator('.shell-session:visible .xterm-viewport')
      .evaluate((element) => {
        const fill = (node) => globalThis.getComputedStyle(node).backgroundColor
        return fill(element) === fill(element.ownerDocument.documentElement)
      })
    expect(matchesTheme).toBe(true)
    await shot('terminal')
    // Preserve the desktop aspect ratio while leaving room for the dock.
    if (!narrow) await page.setViewportSize({ width: 1296, height: 744 })
    await button('SFTP · edge-01').click()
    await expect(page.getByText('edge-01.log', { exact: true })).toBeVisible()
    await expect(page.locator(narrow ? '.file-overlay' : '.file-dock')).toBeVisible()
    await expect(page.locator('.file-limits')).toBeInViewport({ ratio: 1 })
    await shot('files')
    expect(listing.size).toBe(0)
    expect(unexpected).toEqual([])
  } finally {
    await ctx.close()
  }
}

try {
  process.env.VITE_DN7_RELAY_ALLOWLIST = endpoint
  process.env.VITE_DN7_TRANSFER_ALLOWLIST = files
  const config = {
    root,
    mode: 'production',
    envDir: false,
    logLevel: 'warn',
    build: { outDir: scratch, emptyOutDir: false },
  }
  await build(config)
  const app = await preview(config)
  try {
    const browser = await chromium.launch({
      channel: process.env.DN7_BROWSER === 'chrome' ? 'chrome' : undefined,
    })
    try {
      for (const lang of ['zh', 'en'])
        for (const narrow of [false, true]) await capture(browser, lang, narrow)
    } finally {
      await browser.close()
    }
  } finally {
    await app.close()
  }
  // A late missing response must not leave the first few images refreshed.
  const expected = manifest.filter((name) => name.startsWith('assets/preview/'))
  expect([...previews.keys()].sort()).toEqual(expected.toSorted())
  if (!checkOnly) {
    for (const name of expected) await writeFile(name, previews.get(name))
  }
  console.log(checkOnly ? 'All product previews verified.' : 'All product previews refreshed.')
} finally {
  await rm(scratch, { force: true, recursive: true })
}
