import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { content, languages, pages, path } from '../src/content.mjs'
import { render } from '../src/render.mjs'

const previews = languages.flatMap((lang) =>
  content(lang).views.flatMap(({ id }) =>
    ['', '-small'].map((suffix) => 'preview/' + lang + '-' + id + suffix + '.png'),
  ),
)
export const manifest = [
  ...languages.flatMap((lang) => pages.map((page) => path(lang, page).slice(1) + 'index.html')),
  ...['dn7.svg', 'apple-touch-icon.png', ...previews].map((name) => 'assets/' + name),
  'site.css',
  'site.js',
]
export async function build(outDir = 'dist') {
  const entries = new Map()
  for (const lang of languages) {
    for (const page of pages) entries.set(path(lang, page).slice(1) + 'index.html', render(lang, page))
  }
  for (const name of manifest) {
    if (!entries.has(name))
      entries.set(name, await readFile(name.startsWith('assets/') ? name : 'src/' + name))
  }
  for (const [name, data] of entries) {
    const destination = join(outDir, name)
    await mkdir(dirname(destination), { recursive: true })
    await writeFile(destination, data)
  }
  return entries.size
}
if (import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  console.log('Built ' + (await build()) + ' site files')
}
