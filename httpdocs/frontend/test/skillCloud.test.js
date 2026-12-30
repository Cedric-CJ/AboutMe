import test from 'node:test'
import assert from 'node:assert/strict'
import { scatterSkills } from '../src/skillCloud.js'

const sizes = [32, 54, 35, 83, 31, 57, 48, 155, 32, 34, 43, 36, 98, 56, 98, 55, 55, 60, 38, 89]
  .map(width => ({ width, height: 19 }))

function checkLayout(width, { boxes, height }) {
  assert.equal(boxes.length, sizes.length)
  for (const [i, box] of boxes.entries()) {
    const { x, y, rx, ry, scale } = box
    assert.ok(rx >= sizes[i].width * scale / 2 + 4)
    assert.ok(ry >= sizes[i].height * scale / 2 + 4)
    assert.ok(x >= rx && x + rx <= width)
    assert.ok(y >= ry && y + ry <= height)
    for (const other of boxes.slice(0, i)) {
      assert.ok(Math.abs(other.x - x) >= other.rx + rx || Math.abs(other.y - y) >= other.ry + ry)
    }
  }
}

test('mobile words spread across the field with space to zoom and float', () => {
  let seed = 42
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  for (const width of [254, 324, 414, 702, 794]) {
    const layout = scatterSkills(sizes, width, random)
    checkLayout(width, layout)
    assert.ok(new Set(layout.boxes.map(box => Math.floor(box.x / 20))).size > 5)
  }
})

test('repeated collisions grow the field without dropping any skills', () => {
  const layout = scatterSkills(sizes, 254, () => .5)
  assert.ok(layout.height > 400)
  checkLayout(254, layout)
})
