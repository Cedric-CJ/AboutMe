// Offline conversion only. The site and CI build use the checked-in assets.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, rmSync, renameSync } from 'node:fs'
import { join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'

const pictures = fileURLToPath(new URL('../src/assets/Pictures/', import.meta.url))
const output = join(pictures, 'web')
const originals = new Map()
const requested = process.argv.slice(2)

for (const folder of ['Box', 'Card', 'Grid', 'Slide', 'Vergleich']) {
  const dir = join(pictures, 'Gallery', folder)
  for (const file of readdirSync(dir).filter(file => /\.jpg$/i.test(file))) {
    const name = parse(file).name
    if (originals.has(name)) throw new Error('Duplicate photo name: ' + name)
    originals.set(name, join(dir, file))
  }
}
for (const name of requested) {
  if (!originals.has(name)) throw new Error('Unknown photo: ' + name)
}

mkdirSync(join(output, 'thumb'), { recursive: true })
const temp = mkdtempSync(join(output, '.convert-'))
try {
  for (const [name, source] of originals) {
    if (requested.length && !requested.includes(name)) continue
    for (const thumb of [true, false]) {
      const target = join(output, thumb ? 'thumb' : '', name)
      const png = join(temp, 'resized.png')
      const limit = thumb ? '540x540>' : '1440x1440>'
      execFileSync('magick', ['-limit', 'thread', '4', source, '-auto-orient', '-resize', limit, '-strip', 'PNG24:' + png])
      execFileSync('avifenc', ['-j', '4', '-s', '6', '-q', thumb ? '48' : '59', '-y', '420',
        '--creation-time', '1', '--modification-time', '1', png, join(temp, 'photo.avif')])
      renameSync(join(temp, 'photo.avif'), target + '.avif')
      execFileSync('magick', [png, '-quality', thumb ? '72' : '82', '-strip', join(temp, 'photo.webp')])
      renameSync(join(temp, 'photo.webp'), target + '.webp')
    }
    console.log(name)
  }
} finally {
  rmSync(temp, { recursive: true })
}
