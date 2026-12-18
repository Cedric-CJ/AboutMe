<template>
  <div class="sky" aria-hidden="true">
    <template v-if="season === 'halloween'">
      <svg v-for="flight in flights" :key="flight['--from']" class="bat" viewBox="0 0 64 42" :style="flight">
        <path class="wing left" d="M30 19Q20 4 1 7Q10 13 6 22Q14 17 18 27Q25 23 30 33Z"/>
        <path class="wing right" d="M34 19Q44 4 63 7Q54 13 58 22Q50 17 46 27Q39 23 34 33Z"/>
        <path d="M26 10L32 16L38 10L37 22Q39 31 32 36Q25 31 27 22Z"/>
      </svg>
    </template>
    <template v-else>
      <svg v-for="(x, i) in petals" :key="i" class="petal" viewBox="0 0 32 32"
        :style="{ left: x + '%', animationDelay: -(i * 7 + 4) + 's', animationDuration: (16 + i % 6 * 2) + 's' }">
        <path fill="#ffc7e6" d="M16 28C-2 22 6 0 14 5l2 4 3-4c10-4 12 18-3 23"/>
      </svg>
    </template>
  </div>
</template>
<script setup>
defineProps({ season: String })
const petals = [4, 91, 13, 82, 6, 95, 18, 88]

// Positions are viewport-relative. The browser handles the whole flight without a JS frame loop.
function flight(seconds, phase, beat, width, ...points) {
  const [from, a, b, c, to] = points.map(([x, y, tilt]) =>
    `translate3d(${x}vw,${y}vh,0) rotate(${tilt}deg)`)
  return {
    '--from': from, '--a': a, '--b': b, '--c': c, '--to': to,
    '--beat': beat + 'ms', width: width + 'px',
    animationDuration: seconds + 's', animationDelay: -phase + 's'
  }
}
const flights = [
  flight(19, 3, 380, 43, [-14,42,-25], [13,13,12], [46,24,-6], [76,6,9], [104,23,23]),
  flight(24, 6, 470, 34, [105,82,16], [84,56,25], [57,71,-20], [17,49,12], [-14,57,-12]),
  flight(22, 12, 405, 38, [72,105,-14], [96,72,-24], [82,41,20], [91,14,-16], [62,-15,-24]),
  flight(28, 8, 530, 33, [4,-12,8], [19,28,-19], [6,56,12], [29,83,-12], [58,105,19]),
  flight(26, 19, 430, 51, [-12,90,-14], [23,73,4], [58,89,-8], [85,63,-22], [109,70,12]),
  flight(32, 24, 495, 29, [108,28,-8], [71,15,12], [42,33,-7], [12,22,17], [-14,40,-16])
]
</script>
<style scoped>
.sky { position:fixed; inset:0; z-index:-1; pointer-events:none; overflow:hidden; contain:strict }
.bat { position:absolute; inset:0 auto auto 0; fill:#c8afff; opacity:.5; animation:fly linear infinite }
.bat { transition:translate .75s ease-in, opacity .65s ease-in }
.bat:nth-child(even) { opacity:.32; --escape:-120vw }
html:has(#navMenu[open]) .bat { translate:var(--escape,120vw) -30vh; opacity:0 }
html:has(#navMenu[open]) .wing { animation-play-state:paused }
.wing { transform-origin:32px 22px; animation:flap var(--beat) ease-in-out infinite }
.left { --angle:-30deg }
.right { --angle:30deg }
@keyframes flap {
  0%,100% { transform:rotate(var(--angle)) scaleY(.88) }
  52% { transform:rotate(calc(var(--angle) * -1)) scale(.89,.46) }
}
@keyframes fly {
  0% { transform:var(--from) }
  25% { transform:var(--a) }
  50% { transform:var(--b) }
  75% { transform:var(--c) }
  100% { transform:var(--to) }
}
.petal { position:absolute; top:-34px; width:14px; opacity:.38; animation:drift linear infinite }
.petal:nth-child(3n) { width:9px; opacity:.6 }
.petal:nth-child(3n+1) { width:19px; opacity:.26 }
@keyframes drift {
  0% { transform:translate(0,0) rotate(-20deg) }
  50% { transform:translate(-3vw,52vh) rotate(25deg) }
  100% { transform:translate(1vw,calc(100vh + 36px)) rotate(-20deg) }
}
@media (max-width:760px), (update:slow) {
  .bat:nth-child(n+4), .petal:nth-child(n+7) { display:none }
}
@media (prefers-reduced-motion: reduce) { .sky { display:none } }
</style>
