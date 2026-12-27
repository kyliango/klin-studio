import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname } from 'node:path'
import assert from 'node:assert/strict'
import { routes, missing, render } from './dist-ssr/render.js'
import { SITE } from './src/data/site.js'
const shell = readFileSync('dist/index.html', 'utf8')
const urls = new Set(routes.map((p) => p.path))
assert.equal(urls.size, routes.length)
const fragments = new Map(),
  targets = [],
  usedMedia = new Set()
const titles = new Set(),
  descriptions = new Set()
for (const p of [...routes, missing]) {
  const { head, html } = render(p)
  fragments.set(
    p.path,
    new Set(Array.from(html.matchAll(/ id="([^"]+)"/g), (m) => m[1])),
  )
  const result = shell
    .replace(/<title>[^]*?<link rel="canonical"[^>]*>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>')
  for (const token of [
    '<title>',
    '<h1',
    'rel="canonical"',
    'name="description"',
    'application/ld+json',
    'property="og:title"',
  ])
    assert.equal(result.split(token).length, 2, p.path + token)
  titles.add(result.match(/<title>(.*?)<\/title>/)[1])
  descriptions.add(p.desc)
  assert(result.includes('rel="canonical" href="' + SITE.url + p.path + '"'))
  JSON.parse(result.match(/application\/ld\+json">(.*?)<\/script>/)[1])
  assert(!/aggregateRating|"Review"|4,9|opacity:\s*0/.test(result))
  for (const [, link] of result.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    const [path, hash] = link.split('#')
    if (!path || path.startsWith('/')) {
      const file = decodeURIComponent(path.split('?')[0])
      assert(
        !path || urls.has(path) || existsSync('dist' + file),
        link + ' on ' + p.path,
      )
      if (hash) targets.push([path || p.path, hash])
      if (file.startsWith('/medias/chantiers/')) usedMedia.add(file)
    }
  }
  const file = 'dist' + (p.path === '/' ? '/index' : p.path) + '.html'
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, result)
}
for (const [path, id] of targets)
  assert(fragments.get(path)?.has(id), path + '#' + id)
assert.equal(titles.size, routes.length + 1)
assert.equal(descriptions.size, titles.size)
writeFileSync(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes
      .map((p) => '<url><loc>' + SITE.url + p.path + '</loc></url>')
      .join('\n') +
    '\n</urlset>',
)
console.log(
  routes.length +
    ' pages vérifiées + 404 · ' +
    usedMedia.size +
    ' médias de chantiers',
)
