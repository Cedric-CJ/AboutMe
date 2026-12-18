import test from 'node:test'
import assert from 'node:assert/strict'
import { swipeStep } from '../src/components/gallery/parts/gallery.js'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { seasonFor } from '../src/season.js'
import { cedricAge } from '../src/profile.js'
import { createPinia, setActivePinia } from 'pinia'
import { useThemeStore, accentOptions, swatches, seasonalColors, defaultAccent } from '../src/stores/theme.js'
import { networkGroups } from '../src/data/homeNetwork.js'
import { updates } from '../src/data/updates.js'

test('season dates include Good Friday through Easter Monday, including DST changes', () => {
  for (const [year, month, day] of [[2024, 3, 31], [2026, 4, 5], [2027, 3, 28], [2038, 4, 25]]) {
    for (let offset = -3; offset <= 2; offset++) {
      const expected = offset >= -2 && offset <= 1 ? 'easter' : ''
      assert.equal(seasonFor(new Date(year, month - 1, day + offset, 12)), expected)
    }
  }
  assert.equal(seasonFor(new Date(2026, 9, 24)), '')
  assert.equal(seasonFor(new Date(2026, 9, 25)), 'halloween')
  assert.equal(seasonFor(new Date(2026, 9, 31)), 'halloween')
  assert.equal(seasonFor(new Date(2026, 10, 1)), '')
})

test('localized news uses the same deep links and the thesis URL is HTTPS', () => {
  assert.deepEqual(updates.de.map(post => post.id), updates.en.map(post => post.id))
  assert.match(updates.de.find(post => post.id === "bachelorarbeit").linkText, /^Bachelorarbeit /)
  for (const posts of Object.values(updates)) {
    const pdf = new URL(posts.find(post => post.id === 'bachelorarbeit').linkUrl)
    assert.equal(pdf.origin, 'https://github.com')
    assert.match(pdf.pathname, /Bachelorthesis_Cedric_Jon_Arnhold_2026-Wirtschaftsinformatik\.pdf$/)
  }
})

test('sitemap contains both languages of all public pages on the canonical domain', () => {
  const xml = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
  const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
  const routes = readFileSync(new URL('../src/router/index.js', import.meta.url), 'utf8')
  const publicPaths = [...routes.matchAll(/path: '([^']+)', name: '(?:de|en)-(home|about|gallery|blog|projects|order)'/g)]
  assert.equal(publicPaths.length, 12)
  assert.deepEqual(locations.sort(), publicPaths.map(match => 'https://specialcode.de' + match[1]).sort())
})

const pictures = new URL('../src/assets/Pictures/', import.meta.url)
test('gallery retains all eight variants and stays within the preview budgets', () => {
  const page = readFileSync(new URL('../src/pages/Gallery.vue', import.meta.url), 'utf8')
  const entries = [...page.matchAll(/item\('([^']+)', '([^']+)'/g)]
  assert.deepEqual(entries.map(match => match[1]), [
    'Hover', 'Masonry', 'Thumbnail', 'Vergleich', 'SlideGallery', 'CardGallery', 'GridGallery', 'BoxGallery'
  ])
  const size = extension => entries.reduce((sum, [, , name]) =>
    sum + statSync(new URL('web/thumb/' + name + extension, pictures)).size, 0)
  assert.ok(size('.avif') < 150000)
  assert.ok(size('.webp') < 300000)
})

test('all gallery originals have both formats and both sizes', () => {
  const names = new Set()
  for (const dir of ['Box', 'Card', 'Grid', 'Slide', 'Vergleich']) {
    const files = readdirSync(new URL('Gallery/' + dir, pictures))
    for (const file of files.filter(name => name.endsWith('.jpg'))) {
      const name = file.slice(0, -4)
      assert.ok(!names.has(name), 'Duplicate photo ' + name)
      names.add(name)
      for (const folder of ['web/', 'web/thumb/']) {
        for (const extension of ['avif', 'webp']) {
          const path = folder + name + '.' + extension
          const data = readFileSync(new URL(path, pictures))
          assert.equal(data.toString('ascii', 8, 12), extension === 'avif' ? 'avif' : 'WEBP', path)
          assert.ok(!data.includes('Exif'), path)
        }
      }
    }
  }
  assert.equal(names.size, 26)
})

test('swiping distinguishes navigation from taps and vertical scrolling', () => {
  assert.equal(swipeStep(-60, 10), 1)
  assert.equal(swipeStep(60, -10), -1)
  for (const [x, y] of [[0, 0], [30, 0], [-60, 90], [48, 48], [5, -90]]) {
    assert.equal(swipeStep(x, y), 0)
  }
})

test('Christmas runs from Monday after Totensonntag to the end of 6 January', () => {
  for (const [year, day] of [[2022, 21], [2023, 27], [2026, 23], [2027, 22]]) {
    assert.equal(seasonFor(new Date(year, 10, day - 1, 23, 59)), '')
    assert.equal(seasonFor(new Date(year, 10, day)), 'winter')
    assert.equal(seasonFor(new Date(year, 11, 25)), 'winter')
    assert.equal(seasonFor(new Date(year + 1, 0, 6, 23, 59)), 'winter')
    assert.equal(seasonFor(new Date(year + 1, 0, 7)), '')
  }
})

test('network diagram has current services, public documentation and no IP addresses', () => {
  for (const english of [false, true]) {
    const nodes = networkGroups(english).flatMap(group => group.items)
    assert.equal(nodes.length, 13)
    assert.doesNotMatch(JSON.stringify(nodes), /(?:\d{1,3}\.){3}\d{1,3}|Syncthing|Caddy/)
    assert.ok(nodes.some(node => node.title === 'Quantum'))
    assert.match(nodes.find(node => node.title === 'Toshiba').detail, /Quantum/)
    assert.match(nodes.find(node => node.title === 'Kopia').detail, english ? /Sunday at 3 am/ : /Sonntag um 3 Uhr/)
    for (const node of nodes) {
      assert.ok(node.links.length)
      for (const [, url] of node.links) assert.equal(new URL(url).protocol, 'https:')
    }
  }
})

test('age changes at midnight on 2 April', () => {
  assert.equal(cedricAge(new Date(2025, 3, 1, 23, 59)), 21)
  assert.equal(cedricAge(new Date(2026, 3, 2)), 23)
  assert.equal(cedricAge(new Date(2026, 11, 17)), 23)
  assert.equal(cedricAge(new Date(2027, 0, 1)), 23)
  assert.equal(cedricAge(new Date(2027, 3, 2)), 24)
})

test('seasonal colour is automatic until a visitor chooses an accent, with red as the default', () => {
  setActivePinia(createPinia())
  const theme = useThemeStore()
  assert.equal(theme.activeAccent, defaultAccent)
  assert.equal(theme.activeAccent, '#ff5353')
  for (const season of [defaultAccent, ...Object.values(seasonalColors)]) {
    theme.seasonalAccent = season
    assert.equal(theme.activeAccent, season)
    for (const [chosen] of swatches) {
      theme.setAccent(chosen)
      assert.equal(theme.activeAccent, chosen)
      const visible = accentOptions(season, theme.accent).map(option => option[3])
      assert.equal(visible.length, 4)
      assert.ok(!visible.includes('#3be0ca'))
      assert.equal(visible.filter(color => color === theme.activeAccent).length, 1)
    }
    theme.setAccent('auto')
    assert.equal(theme.activeAccent, season)
  }
})

test('both legal notices carry the current address', () => {
  for (const page of ['Privacy', 'Publisher']) {
    const source = readFileSync(new URL('../src/pages/' + page + '.vue', import.meta.url), 'utf8')
    assert.match(source, /Yalova Str\. 4/)
    assert.match(source, /72108 Rottenburg/)
  }
})
