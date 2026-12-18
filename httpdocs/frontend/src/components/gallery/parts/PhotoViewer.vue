<template>
  <dialog ref="dialog" :aria-label="english ? 'Photo viewer' : 'Fotoansicht'" class="lightbox"
    @close="photos = []" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
    <div ref="screen" class="screen" @fullscreenchange="native = documentFullscreen()">
      <header>
        <span aria-live="polite" aria-atomic="true" v-if="current">
          <b>{{ index + 1 }} / {{ photos.length }}</b> {{ current.title }}
        </span>
        <button v-if="canExpand" type="button" class="expand" @click="toggleScreen"
          :aria-label="native ? (english ? 'Exit fullscreen' : 'Vollbild beenden') : (english ? 'Fullscreen' : 'Vollbild')">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path :d="native ? 'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6' : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'"/>
          </svg>
        </button>
        <button class="dismiss" autofocus type="button" :aria-label="english ? 'Back to collection' : 'Zurück zur Galerie'" @click="close">✕</button>
      </header>
      <div class="canvas" v-bind="swipe">
        <GalleryPhoto v-if="current" :name="current.name" :alt="current.title" full contain />
      </div>
      <nav :aria-label="english ? 'Change photo' : 'Bild wechseln'">
        <button class="prev" type="button" :aria-label="english ? 'Previous photo' : 'Vorheriges Foto'" @click="move(-1)">‹</button>
        <button class="next" type="button" :aria-label="english ? 'Next photo' : 'Nächstes Foto'" @click="move(1)">›</button>
      </nav>
    </div>
  </dialog>
</template>

<script setup>
import { computed, ref, shallowRef } from 'vue'
import GalleryPhoto from './GalleryPhoto.vue'
import { useSwipe } from './gallery'

defineProps({ english: Boolean })
const dialog = ref(null)
const screen = ref(null)
const photos = shallowRef([])
const index = ref(0)
const current = computed(() => photos.value[index.value])
const native = ref(false)
const canExpand = ref(document.fullscreenEnabled)
const swipe = useSwipe(move)
const documentFullscreen = () => Boolean(screen.value && document.fullscreenElement === screen.value)

function open(items, start) {
  photos.value = items
  index.value = start
  dialog.value.showModal()
}
function move(step) {
  index.value = (index.value + step + photos.value.length) % photos.value.length
}
async function toggleScreen() {
  try {
    if (documentFullscreen()) await document.exitFullscreen()
    else await screen.value.requestFullscreen()
  } catch {
    // Embedded browsers may deny native fullscreen. Keep the viewport viewer usable.
    canExpand.value = false
  }
}
async function close() {
  if (documentFullscreen()) await toggleScreen()
  dialog.value?.close()
}
defineExpose({ open })
</script>

<style scoped>
.lightbox { margin:0; padding:0; width:100%; height:100vh; height:100dvh; max-width:none; max-height:none; background:#04090e; color:white; overflow:hidden }
.screen { position:relative; display:grid; grid-template-rows:auto minmax(0,1fr); height:100%; background:#04090e;
  padding:max(8px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left)) }
header, nav { display:flex; align-items:center; gap:10px }
header { padding-bottom:8px }
header span { flex:1; white-space:nowrap; text-overflow:ellipsis; overflow:hidden }
b { font-variant-numeric:tabular-nums; color:var(--accent-raw); margin-right:12px }
.canvas { min-height:0; touch-action:pan-y pinch-zoom }
button { display:grid; place-items:center; flex:none; width:46px; height:46px; border-radius:50%; background:#112539e8; border:1px solid #ffffff4d }
button:hover { border-color:var(--accent-raw); color:var(--accent-raw) }
nav { position:absolute; inset:50% max(14px,env(safe-area-inset-right)) auto max(14px,env(safe-area-inset-left)); justify-content:space-between; pointer-events:none }
nav button { font:32px/1 system-ui; pointer-events:auto; padding-bottom:4px }
@media (orientation:portrait) {
  nav { position:static; justify-content:center; padding-top:10px; gap:32px }
  .screen { grid-template-rows:auto minmax(0,1fr) auto }
}
</style>
