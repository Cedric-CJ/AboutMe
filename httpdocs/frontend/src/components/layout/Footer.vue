<template>
  <footer class="relative mt-10 border-t border-white/10">
    <svg v-if="season === 'winter'" class="lights" aria-hidden="true" width="100%" height="30">
      <defs>
        <pattern id="festoon" width="216" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 2Q108 30 216 2" stroke="#698a87" stroke-width="1.5" fill="none"/>
          <g v-for="(light,i) in bulbs" :key="i" :transform="'translate(' + light.x + ' ' + light.y + ') rotate(' + light.tilt + ')'">
            <rect x="-2.5" y="-1" width="5" height="5" rx="1" fill="#74938d"/>
            <circle cy="7" r="8" :fill="light.color" opacity=".12"/>
            <ellipse cy="7" rx="3" ry="4.5" :fill="light.color"/>
            <ellipse cy="6" cx="-1" rx=".8" ry="1.5" fill="white"/>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="30" fill="url(#festoon)"/>
    </svg>
    <svg v-else-if="season === 'easter'" class="meadow" aria-hidden="true" width="100%" height="43">
      <defs>
        <pattern id="crocuses" width="184" height="43" patternUnits="userSpaceOnUse">
          <path d="M0 39Q50 30 95 39T184 39V43H0" fill="#55977a"/>
          <path v-for="i in 8" :key="i" :transform="'translate(' + (i*23-13) + ' 42)'"
            d="M-9 0l-4-10L-3-3L-2-16L2-4L11-11L7 0Z" fill="#75ba86"/>
          <g v-for="(color,i) in ['#b793ff','#ffbf6a','#efa3da']" :key="color"
            :transform="['translate(30 3)','translate(48 12) scale(.8)','translate(137 7)'][i]">
            <path d="M0 39Q-2 26-10 20L-2 31V11H1V32L11 19Q4 29 3 39" fill="#88ce87"/>
            <path d="M0 19Q-7 11 0 1Q7 11 0 19" fill="#ffdf94"/>
            <path d="M0 19Q-9 18-8 5Q-1 7 0 14Q2 6 8 5Q9 18 0 19" :fill="color"/>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="43" fill="url(#crocuses)"/>
    </svg>
    <div class="max-w-6xl mx-auto px-4 pt-6 pb-24 text-zinc-400 flex flex-wrap gap-3 items-center justify-between text-xs sm:text-sm lg:text-base">
      <span>© {{ new Date().getFullYear() }} Cedric Arnhold</span>
      <div class="space-x-3">
        <RouterLink :to="links.publisher" class="hover:text-white">{{ labels.publisher }}</RouterLink>
        <span>|</span>
        <RouterLink :to="links.privacy" class="hover:text-white">{{ labels.privacy }}</RouterLink>
      </div>
    </div>
  </footer>
</template>
<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { inject, computed, ref, onMounted, onBeforeUnmount } from 'vue'

const route = useRoute()
const season = inject('season')
const bulbs = [
  { x: 25, y: 8, tilt: 12, color: '#ff998b' },
  { x: 80, y: 15, tilt: 5, color: '#ffe49b' },
  { x: 136, y: 15, tilt: -5, color: '#91efcf' },
  { x: 191, y: 8, tilt: -12, color: '#ffe49b' }
]

// force recompute when preferred_lang changes
const __langTick = ref(0)

const currentLang = computed(() => {
  void __langTick.value
  const n = String(route.name || '')
  if (n.startsWith('de-')) return 'de'
  if (n.startsWith('en-')) return 'en'
  try {
    const pref = localStorage.getItem('preferred_lang')
    if (pref === 'de' || pref === 'en') return pref
  } catch (e) {}
  return 'de'
})

const labels = computed(() => currentLang.value === 'en' ? ({
  publisher: 'Publisher',
  privacy: 'Privacy'
}) : ({
  publisher: 'Impressum',
  privacy: 'Datenschutz'
}))

const links = computed(() => currentLang.value === 'en' ? ({
  publisher: '/publisher',
  privacy: '/privacy'
}) : ({
  publisher: '/impressum',
  privacy: '/datenschutz'
}))

// React to preferred_lang changes without reload
let onLangChanged
onMounted(() => {
  onLangChanged = () => { __langTick.value++ }
  window.addEventListener('preferred_lang_changed', onLangChanged)
})
onBeforeUnmount(() => {
  if (onLangChanged) window.removeEventListener('preferred_lang_changed', onLangChanged)
})
</script>

<style scoped>
.lights,.meadow { position:absolute; left:0; pointer-events:none }
.lights { top:-12px }
.meadow { bottom:0 }
</style>
