// Place long words first. Leave room around each word for drift and zoom.
export function scatterSkills(sizes, width, random = Math.random) {
  const padding = 6
  const maxAttempts = 150
  const boxes = []
  let height = 400
  const words = sizes.map((size, index) => ({ ...size, index }))
  words.sort((a, b) => b.width - a.width)

  for (const word of words) {
    const zoom = 1.15 + random() * Math.min(.85, width / 1000)
    for (let attempt = 0; attempt <= maxAttempts; attempt++) {
      // On crowded screens reduce the zoom before growing the cloud.
      const scale = Math.min(attempt < 50 ? zoom : 1, (width - 2 * padding) / word.width)
      const rx = word.width * scale / 2 + padding
      const ry = word.height * scale / 2 + padding
      const x = rx + random() * (width - 2 * rx)
      const extend = attempt === maxAttempts
      const y = extend ? height + ry : ry + random() * (height - 2 * ry)
      if (!extend && boxes.some(b => Math.abs(b.x - x) < b.rx + rx && Math.abs(b.y - y) < b.ry + ry)) continue
      boxes[word.index] = { x, y, rx, ry, scale }
      height = Math.max(height, y + ry)
      break
    }
  }
  return { boxes, height }
}
