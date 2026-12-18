<template>
  <canvas ref="canvas" class="snow-canvas" aria-hidden="true" />
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvas = ref(null)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const random = (min, max) => min + Math.random() * (max - min)
let frame, last, ctx
const flakes = []

function spawn(flake) {
  flake.x = random(0, canvas.value.width)
  flake.y = random(-50, -10)
  flake.vx = random(-.05, .05)
  flake.vy = random(.02, .1)
  flake.radius = random(1.4, 2.4)
}

function resize() {
  canvas.value.width = window.innerWidth
  canvas.value.height = window.innerHeight
  ctx.fillStyle = '#fff'
}

function draw(now) {
  frame = requestAnimationFrame(draw)
  if (now - last < 1000 / 30 - 1) return
  const dt = Math.min(now - last, 60)
  last = now
  const { width, height } = canvas.value
  ctx.clearRect(0, 0, width, height)
  if (flakes.length < 100) {
    const flake = {}
    spawn(flake)
    flakes.push(flake)
  }
  ctx.beginPath()
  for (const f of flakes) {
    f.vx = Math.max(-.075, Math.min(.075, f.vx + random(-.001, .001)))
    f.x += f.vx * dt
    f.y += f.vy * dt
    if (f.y > height + f.radius || f.x < -f.radius || f.x > width + f.radius) spawn(f)
    ctx.moveTo(f.x + f.radius, f.y)
    ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
  }
  ctx.fill()
}

function updateMotion() {
  cancelAnimationFrame(frame)
  if (motion.matches || document.hidden) return
  last = performance.now()
  frame = requestAnimationFrame(draw)
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  if (!ctx) return
  resize()
  updateMotion()
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', updateMotion)
  motion.addEventListener('change', updateMotion)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('resize', resize)
  document.removeEventListener('visibilitychange', updateMotion)
  motion.removeEventListener('change', updateMotion)
})
</script>

<style scoped>
.snow-canvas { position:fixed; inset:0; z-index:-2; pointer-events:none; opacity:.45 }
@media (prefers-reduced-motion: reduce) { .snow-canvas { display:none } }
</style>
