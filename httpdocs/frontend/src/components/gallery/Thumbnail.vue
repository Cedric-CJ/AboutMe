<template>
  <div class="modern-gallery-3" @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)">
    <div class="main-display">
      <button class="image-container" type="button" v-bind="swipe" aria-haspopup="dialog"
        :aria-label="(english ? 'View full photo · ' : 'Foto vergrößern · ') + current.title + ' · ' + current.description" @click="expand">
        <GalleryPhoto :key="current.name" :name="current.name" full contain />
        <span class="image-info">{{ current.title }} · {{ current.description }}</span>
      </button>
      <button class="nav-btn prev" :aria-label="english ? 'Previous' : 'Zurück'" @click="step(-1)">‹</button>
      <button class="nav-btn next" :aria-label="english ? 'Next' : 'Weiter'" @click="step(1)">›</button>
    </div>
    <div class="thumbnails">
      <button v-for="(photo, i) in slides" :key="photo.name" class="thumbnail" :aria-pressed="index === i"
        @click="select(i)">
        <GalleryPhoto :name="photo.name" :alt="photo.title" />
      </button>
      <button class="play" :aria-label="playing ? (english ? 'Pause' : 'Pausieren') : (english ? 'Play' : 'Abspielen')"
        @click="playing = !playing">{{ playing ? 'Ⅱ' : '▶' }}</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watchEffect, onBeforeUnmount } from 'vue'
import GalleryPhoto from './parts/GalleryPhoto.vue'
import { useGallery, useSwipe } from './parts/gallery'

const { english, showPhoto } = useGallery()
const slides = computed(() => [
  { name: 'Alanya', title: 'Alanya', description: english.value ? 'Mediterranean' : 'Mittelmeer' },
  { name: 'Wasserfall', title: english.value ? 'Waterfall' : 'Wasserfall', description: english.value ? 'Nature' : 'Natur' },
  { name: 'Berge', title: english.value ? 'Mountains' : 'Berge', description: english.value ? 'Range' : 'Gebirge' },
  { name: 'Katze4', title: english.value ? 'Cat' : 'Katze', description: english.value ? 'Animal' : 'Tier' }
])
const index = ref(0)
const current = computed(() => slides.value[index.value])
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const playing = ref(!motion.matches)
const swipe = useSwipe(step)
function select(i) {
  playing.value = false
  index.value = (i + slides.value.length) % slides.value.length
}
function step(n) { select(index.value + n) }
function expand() {
  playing.value = false
  showPhoto(slides.value, index.value)
}
function pause() { playing.value = false }
motion.addEventListener('change', pause)
onBeforeUnmount(() => motion.removeEventListener('change', pause))
watchEffect(cleanup => {
  if (!playing.value) return
  const timer = setInterval(() => {
    if (!document.hidden) index.value = (index.value + 1) % slides.value.length
  }, 5000)
  cleanup(() => clearInterval(timer))
})
</script>

<style scoped>
.modern-gallery-3 { background:#09121d; border-radius:16px; overflow:hidden; color:white }
.main-display { position:relative; height:clamp(150px, min(70dvh, 75vw, 760px), calc(100dvh - 146px)) }
.image-container { display:block; width:100%; height:100%; background:#03070a; touch-action:pan-y pinch-zoom; cursor:zoom-in }
.image-container:focus-visible { outline-offset:-3px }
.image-container picture { animation:reveal .24s ease-out }
@keyframes reveal { from { opacity:.4; transform:translateX(6px) } }
.image-info { position:absolute; left:12px; bottom:10px; padding:4px 10px; background:#03070acc; border-radius:8px; font-size:.9rem }
.nav-btn, .play { width:44px; height:44px; border-radius:50%; background:#112539df; border:1px solid #ffffff44; display:grid; place-items:center; flex:none }
.nav-btn { position:absolute; top:50%; transform:translateY(-50%); font:30px/1 system-ui; padding-bottom:4px }
.prev { left:6px }
.next { right:6px }
.thumbnails { display:flex; gap:clamp(4px,1vw,10px); padding:8px; align-items:center; justify-content:center }
.thumbnail { width:68px; min-width:0; height:46px; border-radius:8px; overflow:hidden; border:2px solid transparent }
.thumbnail[aria-pressed=true], button:hover { border-color:var(--accent-raw) }
</style>
