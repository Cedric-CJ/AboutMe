<template>
  <svg viewBox="0 0 174 96" fill="none" aria-hidden="true">
    <defs>
      <linearGradient :id="id" x1=".2" y1=".1" x2=".8" y2=".9">
        <stop stop-color="#486175"/><stop offset=".34" stop-color="#e2eff7"/>
        <stop offset=".57" stop-color="#93afc2"/><stop offset="1" stop-color="#294459"/>
      </linearGradient>
    </defs>
    <g v-for="([x,y], i) in ends.slice(0, Math.min(7, count))" :key="i"
      :transform="'translate('+x+' '+y+')'" :class="{ extra: i === 6 }">
      <path d="M-5-10L60-40A11 11 0 0 1 70-20L5 10Z" :fill="'url(#'+id+')'"/>
      <circle r="11" fill="#122636" stroke="#d4e4ee" stroke-width="2.7"/>
      <path d="M-7 3A8 8 0 0 1 3-7" stroke="#020f1a" stroke-width="3"/>
    </g>
  </svg>
</template>
<script setup>
import { useId } from 'vue'
defineProps({ count: { type:Number, default:7 } })
const id = useId()
const ends = [[66,65],[41,65],[16,65],[78,43],[53,43],[28,43],[91,65]]
</script>
<style scoped>
.extra path:first-child { fill:var(--accent-raw) }
.extra circle { stroke:var(--accent-label,var(--accent-raw)); fill:#241f29 }
</style>
