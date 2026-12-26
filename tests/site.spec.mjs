import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { languages, pages, path, content, commands } from '../src/content.mjs'

async function a11y(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
}
async function fits(page) {
  const headline = await page.locator('#headline').evaluateAll((items) =>
    items.map((el) => {
      const { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing } =
        globalThis.getComputedStyle(el)
      const rect = el.getBoundingClientRect()
      return {
        viewport: globalThis.innerWidth,
        width: rect.width,
        scrollWidth: el.scrollWidth,
        fontFamily,
        fontSize,
        fontWeight,
        lineHeight,
        letterSpacing,
        lines: Math.round(rect.height / parseFloat(lineHeight)),
      }
    }),
  )
  if (headline.length) {
    const info = JSON.stringify(headline[0])
    expect(
      headline.map((h) => h.lines),
      info,
    ).toEqual([2])
    expect(headline[0].scrollWidth, info).toBeLessThanOrEqual(Math.ceil(headline[0].width))
  }
  expect(
    await page.evaluate(() => globalThis.document.documentElement.scrollWidth <= globalThis.innerWidth),
  ).toBe(true)
}
async function previewFits(page, width) {
  const labels = await page.locator('.preview label').evaluateAll((items) =>
    items.map((el) => {
      const box = el.getBoundingClientRect()
      const style = globalThis.getComputedStyle(el)
      return {
        top: box.top,
        right: box.right,
        width: box.width,
        font: style.fontFamily,
        size: style.fontSize,
      }
    }),
  )
  const zoom = await page.locator('.zoom:visible').boundingBox()
  const note =
    'Preview tab and zoom must not overlap at ' + width + 'px ' + JSON.stringify({ labels, zoom })
  expect(new Set(labels.map((l) => l.top)).size, note).toBe(1)
  expect(labels.at(-1).right, note).toBeLessThanOrEqual(zoom.x)
  const panel = await page.locator('.preview').boundingBox()
  const frame = await page.locator('.shots').boundingBox()
  expect(Math.abs(panel.width - frame.width), note).toBeLessThanOrEqual(3)
}
async function photo(page, name) {
  if (process.env.DN7_CAPTURE_TESTS === '1')
    await page.screenshot({ path: 'test-results/' + name + '.png', animations: 'disabled' })
}
for (const lang of languages) {
  const copy = content(lang)
  test(
    lang + ' guide answers work by keyboard on narrow screens without scripts',
    async ({ browser, baseURL }) => {
      const ctx = await browser.newContext({
        baseURL,
        javaScriptEnabled: false,
        viewport: { width: 320, height: 620 },
      })
      try {
        const page = await ctx.newPage()
        await page.goto(path(lang, 'guide'))
        const list = page.locator('#questions details')
        await expect(list).toHaveCount(10)
        const link = page.getByRole('link', { name: copy.verifyStack })
        await expect(link).toHaveAttribute(
          'href',
          'https://github.com/Digital-Network-7/.github/blob/main/verification/' +
            (lang === 'zh' ? 'README.zh-CN.md' : 'README.md'),
        )
        for (const [index, [question, answer]] of copy.questions.entries()) {
          const item = list.nth(index),
            summary = item.locator('summary')
          await expect(summary).toHaveText(question)
          await expect(item.locator('p')).toBeHidden()
          await summary.focus()
          await page.keyboard.press('Enter')
          await expect(item.locator('p')).toBeVisible()
          await expect(item.locator('p')).toHaveText(answer)
        }
        await fits(page)
        await list.last().locator('summary').press('Space')
        await expect(list.last().locator('p')).toBeHidden()
      } finally {
        await ctx.close()
      }
    },
  )
  // Axe requires script execution. Keep the script-free keyboard exercise
  // separate so both the native fallback and the expanded content are tested.
  test(lang + ' expanded answers remain accessible at desktop and mobile widths', async ({ page }) => {
    await page.goto(path(lang, 'guide') + '#questions')
    for (const summary of await page.locator('#questions summary').all()) {
      await summary.click()
    }
    await expect(page.locator('#questions details[open]')).toHaveCount(10)
    for (const width of [1366, 320]) {
      await page.setViewportSize({ width, height: 720 })
      await fits(page)
      await a11y(page)
    }
  })
  for (const id of pages) {
    test(lang + ' ' + id + ' stays local, accessible and responsive', async ({ page, baseURL }) => {
      const unexpected = []
      page.on('pageerror', (error) => unexpected.push(error.name))
      page.on('request', (req) => {
        if (!req.url().startsWith(baseURL + '/')) unexpected.push('remote')
      })
      page.on('response', (r) => {
        if (r.status() !== 200) unexpected.push(r.status())
      })
      await page.goto(path(lang, id))
      await expect(page.locator('html')).toHaveAttribute('lang', copy.locale)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      await fits(page)
      await photo(page, lang + '-' + id)
      await a11y(page)
      for (const width of [1280, 1141, 1024, 941, 940, 820, 768, 581, 580, 390, 380, 320]) {
        await page.setViewportSize({ width, height: 850 })
        await fits(page)
        if (id === 'home') await previewFits(page, width)
        if (width === 390) {
          await expect
            .poll(() =>
              page.evaluate(() =>
                [...globalThis.document.images]
                  .filter((img) => img.offsetWidth)
                  .every((img) => img.complete && img.naturalWidth > 0),
              ),
            )
            .toBe(true)
          if (id === 'home')
            await expect
              .poll(() =>
                page
                  .locator('figure:visible img')
                  .evaluate((img) => img.currentSrc.endsWith('agent-small.png')),
              )
              .toBe(true)
          await photo(page, lang + '-' + id + '-mobile')
          await a11y(page)
        }
      }
      expect(unexpected).toEqual([])
    })
  }
  test(
    lang + ' switches between app views, uses keyboard controls and enlarges the preview',
    async ({ page }) => {
      await page.goto(path(lang))
      const visible = page.locator('figure:visible img')
      await expect(visible).toHaveAttribute('src', '/assets/preview/' + lang + '-agent.png')
      await page.locator('#view-agent').focus()
      await page.keyboard.press('ArrowRight')
      await expect(visible).toHaveAttribute('src', '/assets/preview/' + lang + '-devices.png')
      await page.keyboard.press('ArrowRight')
      await expect(visible).toHaveAttribute('src', '/assets/preview/' + lang + '-terminal.png')
      await page.keyboard.press('ArrowRight')
      await expect(visible).toHaveAttribute('src', '/assets/preview/' + lang + '-files.png')
      await expect.poll(() => visible.evaluate((img) => img.naturalWidth)).toBe(2592)
      await photo(page, lang + '-files')
      await page.keyboard.press('ArrowRight')
      await expect(visible).toHaveAttribute('src', '/assets/preview/' + lang + '-agent.png')
      await page.locator('.zoom:visible').click()
      const box = page.getByRole('dialog')
      await expect(box).toBeVisible()
      await expect(box.getByRole('img')).toHaveAttribute(
        'src',
        '/assets/preview/' + lang + '-agent.png',
      )
      await a11y(page)
      await page.keyboard.press('Escape')
      await expect(box).not.toBeVisible()
      await expect(page.locator('.zoom:visible')).toBeFocused()
      await page.locator('label[for="view-devices"]').click()
      await expect(visible).toHaveAttribute('src', '/assets/preview/' + lang + '-devices.png')
      await page.setViewportSize({ width: 375, height: 810 })
      await expect
        .poll(() => visible.evaluate((img) => img.currentSrc.endsWith('devices-small.png')))
        .toBe(true)
      await page.locator('label[for="view-files"]').click()
      await expect
        .poll(() => visible.evaluate((img) => img.currentSrc.endsWith('files-small.png')))
        .toBe(true)
      await photo(page, lang + '-files-mobile')
      await page.locator('.hamburger summary').click()
      await expect(page.locator('.hamburger nav')).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.locator('.hamburger nav')).not.toBeVisible()
    },
  )
  const features =
    lang === 'zh'
      ? ['带宽', '高速', '极速', '极速', '调度', '常规', '优先', '优先', '私有网络', '1', '2', '5']
      : [
          'Bandwidth',
          'High speed',
          'Ultra speed',
          'Ultra speed',
          'Scheduling',
          'Standard',
          'Priority',
          'Priority',
          'Private networks',
          '1',
          '2',
          '5',
        ]
  const featureCells = (page) => page.locator('#plans tbody tr:not(:first-child) > :visible')
  test(lang + ' shows plan labels on mobile without scripts', async ({ browser, baseURL }) => {
    const page = await browser.newPage({
      baseURL,
      javaScriptEnabled: false,
      viewport: { width: 320, height: 760 },
    })
    try {
      await page.goto(path(lang) + '#plans')
      await expect(featureCells(page)).toHaveText(features)
      await fits(page)
    } finally {
      await page.close()
    }
  })
  test(
    lang + ' switches Pro prices at Beijing midnight and keeps the section when switching language',
    async ({ page }) => {
      await page.clock.install({ time: new Date('2027-06-30T15:59:00Z') })
      await page.clock.pauseAt(new Date('2027-06-30T15:59:59.999Z'))
      await page.goto(path(lang) + '#plans')
      await expect(featureCells(page)).toHaveText(features)
      const terms = page.locator('.offer span:visible')
      await expect(terms).toHaveText(/¥0\.99.*¥2\.99/)
      await expect(page.locator('.cost:visible')).toHaveText([
        '¥0 / ' + copy.month,
        '¥0.99 / ' + copy.month,
        '¥9.90 / ' + copy.month,
      ])
      await page.locator('label[for="annual"]').click()
      await expect(terms).toHaveText(/¥9\.90.*¥29\.90/)
      await expect(page.locator('.cost:visible')).toHaveText([
        '¥0 / ' + copy.year,
        '¥9.90 / ' + copy.year,
        '¥99 / ' + copy.year,
      ])
      await photo(page, lang + '-annual')
      await page.clock.fastForward(1)
      await expect(page.locator('.offer')).toBeHidden()
      await expect(page.locator('.cost:visible')).toHaveText([
        '¥0 / ' + copy.year,
        '¥29.90 / ' + copy.year,
        '¥99 / ' + copy.year,
      ])
      await page.setViewportSize({ width: 320, height: 760 })
      await expect(featureCells(page)).toHaveText(features)
      await fits(page)
      await page.locator('label[for="monthly"]').click()
      await expect(page.locator('.cost:visible').nth(1)).toHaveText('¥2.99 / ' + copy.month)
      await page.locator('.language').click()
      await expect(page).toHaveURL(new RegExp(path(lang === 'zh' ? 'en' : 'zh') + '#plans$'))
      await expect(page.locator('.offer')).toBeHidden()
      await expect(page.locator('.cost:visible').nth(1)).toContainText('¥2.99')
    },
  )
}
test('mobile navigation can reach the guide, copy commands and open the development log', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 700 })
  await page.addInitScript(() => {
    Object.defineProperty(globalThis.navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          globalThis.fixtureClipboard = text
        },
      },
    })
  })
  await page.goto('/')
  await page.locator('.hamburger summary').click()
  await page.locator('.hamburger a[href="/guide/"]').click()
  await page.locator('.copy').first().click()
  expect(await page.evaluate(() => globalThis.fixtureClipboard)).toBe(commands.server)
  await page.locator('.copy').last().click()
  expect(await page.evaluate(() => globalThis.fixtureClipboard)).toBe(commands.web)
  await page.locator('.bottom a[href="/updates/"]').click()
  const entries = content('zh').changes
  await expect(page.locator('.entries article')).toHaveCount(entries.length)
  await expect(page.locator('.entries article h2')).toHaveText(entries.map((entry) => entry[3]))
})
test('primary product and pricing interactions work without scripts', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL })
  try {
    const page = await ctx.newPage()
    await page.goto('/')
    await page.locator('label[for="view-agent"]').click()
    await expect(page.locator('figure:visible img')).toHaveAttribute(
      'src',
      '/assets/preview/zh-agent.png',
    )
    const terms = page.locator('.offer span:visible')
    await expect(terms).toHaveText(/¥0\.99.*2027年6月30日（含）.*2027年7月1日.*¥2\.99/)
    await page.locator('label[for="annual"]').click()
    await expect(terms).toHaveText(/¥9\.90.*2027年6月30日（含）.*2027年7月1日.*¥29\.90/)
    await expect(page.locator('.cost:visible')).toHaveCount(3)
    await expect(page.locator('.year.cost').last()).toBeVisible()
    await page.locator('.primary').click()
    await expect(page.locator('pre')).toHaveCount(2)
  } finally {
    await ctx.close()
  }
})
test('the local preview refuses unrelated paths and unsupported methods', async ({ request }) => {
  expect((await request.get('/package.json')).status()).toBe(404)
  expect((await request.get('/%2e%2e/.git/config')).status()).toBe(404)
  expect((await request.post('/')).status()).toBe(405)
  expect((await request.get('/', { headers: { host: 'invalid.example' } })).status()).toBe(421)
})
test('English heading keeps both lines inside the column with wider fallback fonts', async ({
  page,
}) => {
  await page.goto(path('en'))
  for (const family of ['"DejaVu Sans", Verdana, sans-serif', 'monospace']) {
    await page.locator('.preview').evaluate((el, font) => {
      el.style.fontFamily = font
    }, family)
    await page.locator('#headline').evaluate((el, font) => {
      el.style.fontFamily = font
      el.style.fontWeight = '700'
    }, family)
    for (const width of [1440, 1141, 1024, 941, 940, 580, 390, 320]) {
      await page.setViewportSize({ width, height: 850 })
      await fits(page)
      await previewFits(page, width)
    }
  }
})
