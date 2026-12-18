<template>
  <svg :viewBox="season ? '0 -94 501 287' : '0 0 501 193'" role="img" aria-label="SpecialCode" :class="{ intro }">
    <defs>
      <linearGradient :id="gradient" gradientUnits="userSpaceOnUse" x1="221" y1="166" x2="298" y2="18">
        <stop class="shade" />
        <stop offset=".55" stop-color="var(--accent-raw)" />
        <stop offset="1" class="light" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="currentColor" stroke-width="13" stroke-linejoin="round">
      <g class="letters">
        <path d="M59 30H27a15 15 0 0 0-1 30l16 2a16 16 0 0 1-1 32H8"/>
        <path d="M81 49v70M81 73a21 21 0 1 0 42 0 21 21 0 1 0-42 0"/>
        <path d="M142 72h40a20 20 0 1 0-40 1q0 21 22 21h15"/>
        <path d="M337 48v51M403 48v51m0-26a21 21 0 1 0-42 0 21 21 0 1 0 42 0M427 28v49q0 17 15 17"/>
      </g>
      <g class="letters lower" stroke="currentColor">
        <circle cx="347" cy="145" r="21"/>
        <path d="M428 109v61m0-25a21 21 0 1 0-42 0 21 21 0 1 0 42 0"/>
        <path d="M448 144h40a20 20 0 1 0-40 1q0 21 22 21h15"/>
      </g>
      <path class="arc" d="M303 24A76 76 0 1 0 303 166" :stroke="`url(#${gradient})`"
        stroke-linecap="round" stroke-width="24" pathLength="100" />
      <circle class="point" cx="337" cy="24" r="10.5" stroke="none" fill="var(--accent-raw)" />
    </g>
    <SeasonArt v-if="season" :season="season" />
  </svg>
</template>

<script setup>
import { inject, useId } from 'vue'
import SeasonArt from './SeasonArt.vue'
const season = inject('season')
defineProps({ intro: Boolean })
const gradient = 'tide-' + useId()
</script>

<style scoped>
svg { color:#f4f9ff }
.lower { color:#c9e6f4 }
.shade { stop-color:var(--accent-raw); stop-color:color-mix(in srgb, var(--accent-raw) 68%, #143087) }
.light { stop-color:var(--accent-raw); stop-color:color-mix(in srgb, var(--accent-raw) 62%, white) }
@media (prefers-reduced-motion:no-preference) {
  .intro .arc { stroke-dasharray:100 101; animation:trace 1.15s cubic-bezier(.44,.04,.22,1) both }
  .intro .letters { animation:reveal .55s .35s ease-out both }
  .intro .lower { animation-delay:.55s }
  .intro .point { transform-origin:337px 24px; animation:arrive .36s 1.58s ease-out both }
  @keyframes trace { from { stroke-dashoffset:101 } to { stroke-dashoffset:0 } }
  @keyframes arrive {
    from { transform:translateY(-13px) scale(.25); opacity:0 }
    68% { transform:translateY(1px) scale(1.13); opacity:1 }
    to { transform:none }
  }
  @keyframes reveal { from { opacity:0; transform:translateY(7px) } }
}
</style>
