import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { build, manifest } from '../scripts/build.mjs'
import { languages, pages, path, plans, content, repository } from '../src/content.mjs'
import { render } from '../src/render.mjs'

test('the output file list excludes development scripts, configs and test data', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'dn7-site-test-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  assert.equal(await build(dir), 26)
  const files = (await readdir(dir, { recursive: true, withFileTypes: true }))
    .filter((f) => f.isFile())
    .map((f) => join(f.parentPath, f.name).slice(dir.length + 1))
  assert.deepEqual(files.sort(), [...manifest].sort())
  assert.equal(files.filter((name) => name.endsWith('.html')).length, 6)
  for (const file of files) {
    assert.ok(
      /^(?:index\.html|(?:(?:en|guide|updates)\/){1,2}index\.html|site\.(?:css|js)|assets\/(?:apple-touch-icon\.png|dn7\.svg|preview\/(?:en|zh)-(?:devices|terminal|agent|files)(?:-small)?\.png))$/.test(
        file,
      ),
      file,
    )
  }
})

for (const lang of languages)
  for (const id of pages) {
    test(lang + ' ' + id + ' resolves every local asset and fragment, with no off-site assets', () => {
      const source = render(lang, id)
      assert.ok(source.includes('<html lang="' + content(lang).locale + '">'))
      assert.equal((source.match(/<h1\b/g) ?? []).length, 1)
      assert.ok(source.includes("default-src 'none'"))
      assert.ok(!source.includes('undefined'))
      const ids = [...source.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
      assert.equal(new Set(ids).size, ids.length)
      for (const [, attribute, value] of source.matchAll(/\b(href|src|srcset)="([^"]+)"/g)) {
        if (value.startsWith('https:')) {
          assert.equal(attribute, 'href')
          assert.ok(
            value === repository ||
              value.startsWith(repository + '/') ||
              value === 'https://app.dn7.cn' ||
              value === 'https://beian.miit.gov.cn/',
            value,
          )
          continue
        }
        assert.ok(value.startsWith('/') || value.startsWith('#'), value)
        const [href, anchor] = value.split('#')
        const destination = href || path(lang, id)
        const file = destination.slice(1) + (destination.endsWith('/') ? 'index.html' : '')
        assert.ok(manifest.includes(file), value)
        if (anchor) {
          const route = pages.find((page) => path(lang, page) === destination)
          assert.ok(route)
          assert.ok(render(lang, route).includes('id="' + anchor + '"'), value)
        }
      }
      for (const locale of languages) {
        assert.ok(
          source.includes(
            'rel="alternate" hreflang="' + content(locale).locale + '" href="' + path(locale, id) + '"',
          ),
        )
      }
    })
  }

test('both menus link to the limited-access app and every footer carries the ICP filing', () => {
  for (const lang of languages) {
    for (const id of pages) {
      const source = render(lang, id)
      const menus = [...source.split('</header>')[0].matchAll(/<nav\b[^>]*>(.*?)<\/nav>/gs)]
      assert.equal(menus.length, 2)
      for (const [, menu] of menus) {
        assert.ok(menu.includes('href="https://app.dn7.cn">' + content(lang).app))
      }
      const footer = source.split('<footer')[1]
      assert.ok(footer.includes('href="https://beian.miit.gov.cn/">沪ICP备2026021336号</a>'))
      if (id === 'home') assert.ok(source.includes(content(lang).availability))
    }
  }
})

test('the pricing grid preserves the reviewed CNY amounts and scheduling order', () => {
  assert.deepEqual(
    plans.map((p) => [p.name, p.month, p.year, p.speed, p.order]),
    [
      ['Free', '0', '0', 10, 3],
      ['Pro', '2.99', '29.90', 30, 2],
      ['Ultra', '9.90', '99', 30, 1],
    ],
  )
  assert.deepEqual(plans[1].offer, {
    month: '0.99',
    year: '9.90',
    endsAt: '2027-07-01T00:00:00+08:00',
  })
  for (const lang of languages) {
    const page = render(lang, 'home')
    assert.match(
      page,
      lang === 'zh'
        ? /2027年6月30日（含）.*2027年7月1日.*北京时间/
        : /through June 30, 2027.*July 1, 2027.*Beijing time/,
    )
    const comparison = page.match(/<section id="plans".*?<\/section>/s)[0]
    assert.doesNotMatch(
      comparison,
      /Mbps|顺位|第[一二三123]顺序|\b(first|second|third|[123](st|nd|rd))\b/i,
    )
    assert.ok(page.includes(content(lang).plansNote))
    assert.doesNotMatch(page, /checkout|purchase|lifetime|终身|立即购买/i)
  }
})
test('brand sources are unchanged and previews are 2x PNGs in both orientations', async () => {
  const expected = {
    'dn7.svg': '409c5467e49583f1e25edf9b1dd1dcf4cabe2d18159d5dca979c8a839b0d0c12',
    'apple-touch-icon.png': '302d7e9b361e4758813e602a045cad902efa81f9f9c85235ee22864fdbad852c',
  }
  for (const [file, hash] of Object.entries(expected))
    assert.equal(
      createHash('sha256')
        .update(await readFile('assets/' + file))
        .digest('hex'),
      hash,
    )
  for (const file of manifest.filter((name) => name.includes('/preview/'))) {
    const bytes = await readFile(file)
    assert.equal(bytes.slice(0, 8).toString('hex'), '89504e470d0a1a0a')
    const dimensions = [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]
    assert.deepEqual(
      dimensions,
      file.endsWith('-small.png')
        ? [796, 1020]
        : file.endsWith('-files.png')
          ? [2592, 1488]
          : [2160, 1240],
    )
  }
})
test('four local previews and a chronological log of verified commits appear in both languages', () => {
  for (const lang of languages) {
    const { views, changes } = content(lang)
    assert.deepEqual(
      views.map((v) => v.id),
      ['agent', 'devices', 'terminal', 'files'],
    )
    assert.equal(
      new Set(changes.map(([, repository, sha]) => repository + '/' + sha)).size,
      changes.length,
    )
    const dates = Array.from(new Set(changes.map(([date]) => date)))
    assert.deepEqual(dates, dates.toSorted().reverse())
    const page = render(lang, 'updates')
    assert.deepEqual(
      [...page.matchAll(/<time datetime="([\d-]+)"/g)].map((m) => m[1]),
      dates,
    )
    for (const [date, project, sha] of changes) {
      assert.equal(new Date(date).toISOString().slice(0, 10), date)
      assert.match(sha, /^[0-9a-f]{64}$/)
      assert.ok(page.includes(repository + '/DN7-' + project + '/commit/' + sha))
    }
  }
})

test('Agent leads the product and every preview links to its own connection path', () => {
  assert.deepEqual(
    plans.map((p) => p.networks),
    [1, 2, 5],
  )
  for (const lang of languages) {
    const page = render(lang, 'home')
    const c = content(lang)
    assert.equal(c.routes[0].tag, 'AGENT')
    assert.match(page, /id="view-agent" checked/)
    assert.ok(page.includes(c.networkPolicy))
    const routes = [...page.matchAll(/<article>(.*?)<\/article>/gs)].map((m) => m[1])
    assert.ok(routes[0].includes('Agent') && routes[0].includes('Server'))
    assert.ok(routes[1].includes('Relay') && routes[1].includes('SSH'))
    assert.ok(page.includes(c.trust) && page.includes(c.roadmap))
  }
})
