<template>
  <svg v-if="season && season !== 'winter'" class="mark" viewBox="0 0 40 40" aria-hidden="true">
    <g v-if="season === 'easter'">
      <path fill="#f3a5cc" d="M6 24C6 14 14 2 20 2s14 12 14 22a14 14 0 0 1-28 0"/>
      <path fill="none" stroke="#fff9d8" stroke-width="4" d="m8 16 6 5 6-5 6 5 6-5M7 29q13-5 26 0"/>
      <circle cx="20" cy="10" r="2" fill="#942a67"/>
    </g>
    <g v-else>
      <path fill="none" stroke="#9cd58d" stroke-width="4" d="M20 13q-2-8 5-11"/>
      <rect x="1" y="9" width="38" height="27" rx="13" fill="#ff7a21"/>
      <ellipse cx="20" cy="22" rx="12" ry="15" fill="#ffab42"/>
      <path fill="#35213d" d="m9 22 5-7 4 7zm13 0 4-7 5 7zM10 25l6 2 4-2 4 2 6-2q-10 14-20 0"/>
    </g>
  </svg>
</template>
<script setup>
import { inject } from 'vue'
const season = inject('season')
</script>
<style scoped>
.mark { position:absolute; width:29px; height:29px; right:-8px; top:-14px; transform:rotate(12deg); pointer-events:none; filter:drop-shadow(0 2px 2px #07142285) }
</style>
