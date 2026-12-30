<template>
  <div class="modern-gallery-4">
    <div class="gallery-items">
      <div v-for="(image, i) in images" :key="image.name" class="gallery-item">
        <button class="image-wrapper" type="button" :draggable="i !== 1"
          @click="select(i)" @dragstart="startDrag(i, $event)" @dragend="endDrag">
          <GalleryPhoto :name="image.name" :alt="image.title" />
        </button>
        <span v-if="i === 1" class="source-badge">luckwlt.com</span>
        <a v-else class="source-badge" :href="image.link" target="_blank" rel="noopener noreferrer">
          {{ english ? 'Source' : 'Quelle' }} ↗
        </a>
      </div>
    </div>

    <transition name="fade-zoom" mode="out-in">
      <div v-if="selected === 1" class="single-section">
        <div class="single-container">
          <GalleryPhoto :name="images[1].name" :alt="images[1].title" full contain />
          <FullPhotoButton :photos="images" :index="selected" />
        </div>
      </div>
      <div v-else class="comparison-section">
        <h3>{{ english ? 'Compare photos of the Moon' : 'Mondbilder vergleichen' }}</h3>
        <div class="comparison-frame">
          <div class="comparison-container" role="slider" tabindex="0"
            :aria-label="english ? 'Comparison' : 'Vergleich'" :aria-valuenow="Math.round(position)"
            @keydown.left.prevent="position = Math.max(0, position - 5)"
            @keydown.right.prevent="position = Math.min(100, position + 5)"
            @keydown.home.prevent="position = 0" @keydown.end.prevent="position = 100"
            @pointerdown="startSlide" @pointermove="slide"
            @dragover.prevent="dragOver" @drop.prevent="drop">
            <div class="before-image">
              <GalleryPhoto :name="images[right].name" :alt="images[right].title" :style="scale(right)" full contain />
              <span class="label">{{ english ? 'Right' : 'Rechts' }}</span>
            </div>
            <div class="after-image" :style="{ clipPath: 'inset(0 ' + (100 - position) + '% 0 0)' }">
              <GalleryPhoto :name="images[left].name" :alt="images[left].title" :style="scale(left)" full contain />
              <span class="label">{{ english ? 'Left' : 'Links' }}</span>
            </div>
            <div class="drop-highlight left" :class="{ active: target === 'left' }"></div>
            <div class="drop-highlight right" :class="{ active: target === 'right' }"></div>
            <div class="slider-handle" :style="{ left: position + '%' }">
              <div class="handle-line"></div>
              <div class="handle-circle">⟷</div>
            </div>
          </div>
          <FullPhotoButton :photos="images" :index="selected" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import GalleryPhoto from './parts/GalleryPhoto.vue'
import FullPhotoButton from './parts/FullPhotoButton.vue'
import { useGallery } from './parts/gallery'

const { english } = useGallery()
const sources = [
  'https://www.instagram.com/p/DA9h6IKyye0/?img_index=1',
  null,
  'https://www.instagram.com/p/DOT6diLjFlb/?img_index=3',
  'https://www.reddit.com/r/spaceporn/comments/1mmiggy/hyperdetailed_moon_last_night_by_andrew_mccarthy/',
]
const images = computed(() => sources.map((link, i) => ({
  link, name: 'Mond' + (i + 1), title: (english.value ? 'Moon ' : 'Mond ') + (i + 1)
})))
const left = ref(2)
const right = ref(0)
const selected = ref(2)
const position = ref(50)
const target = ref('')
let dragged = null
let bounds

const scale = i => ({ transform: i === 0 ? 'scale(1.2)' : 'none' })
function select(i) {
  selected.value = i
  if (i !== 1) left.value = i
}
function startSlide(event) {
  if (!event.isPrimary || event.button !== 0) return
  bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.setPointerCapture(event.pointerId)
  slide(event)
}
function slide(event) {
  if (!bounds || !event.currentTarget.hasPointerCapture(event.pointerId)) return
  position.value = Math.max(0, Math.min(100, (event.clientX - bounds.left) * 100 / bounds.width))
}
function startDrag(i, event) {
  dragged = i
  event.dataTransfer.setData('text/plain', String(i))
}
function endDrag() {
  dragged = null
  target.value = ''
}
function dragOver(event) {
  if (dragged === null) return
  const rect = event.currentTarget.getBoundingClientRect()
  target.value = event.clientX - rect.left < rect.width / 2 ? 'left' : 'right'
}
function drop(event) {
  if (dragged === null || dragged === 1) return
  dragOver(event)
  if (target.value === 'left') left.value = dragged
  else right.value = dragged
  selected.value = dragged
  endDrag()
}
</script>

<style scoped>
.modern-gallery-4 { background: rgba(10, 15, 20, 0.9); border-radius: 16px; padding: 30px; color: white; }
/* Desktop: grid thumbnails */
.gallery-items { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 24px; }
.gallery-item { position:relative; cursor: grab; transition: transform 0.3s ease; }
.gallery-item:hover { transform: translateY(-5px); }
.image-wrapper { width:100%; display:block; position: relative; border-radius: 12px; overflow: hidden; background: linear-gradient(45deg, #1a1a2e, #16213e); }
.image-wrapper picture { width: 100%; height: 200px; object-fit: cover; transition: filter 0.3s ease; display:block }
.gallery-item:hover picture { filter: brightness(0.8); }

.source-badge { z-index:1; position: absolute; top: 8px; left: 8px; background: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)),0.85); color: var(--accent-text, #081018); padding: 4px 8px; border-radius: 10px; font-size: 0.72em; font-weight: 700; }
.comparison-section { position:relative; margin-top: 10px; }
.single-section { margin-top: 10px; }
.single-container { position: relative; width: 100%; height: 400px; border-radius: 12px; overflow: hidden; background:#000; display:flex; align-items:center; justify-content:center }
.single-container picture { width:100%; height:100%; object-fit: contain; display:block }
.fade-zoom-enter-active, .fade-zoom-leave-active { transition: opacity .25s ease, transform .25s ease; }
.fade-zoom-enter-from, .fade-zoom-leave-to { opacity: 0; transform: scale(.98); }
.comparison-section h3 { font-size: 1.5em; margin-bottom: 10px; text-align: center; color: var(--accent-raw, var(--accent-default, #f0c33c)); }
.comparison-container { position: relative; width: 100%; height: 400px; border-radius: 12px; overflow: hidden; cursor: ew-resize; }
.before-image, .after-image { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }

.before-image picture, .after-image picture { width: 100%; height: 100%; object-fit: contain; background: #000; transform-origin: center center; }
.label { position: absolute; bottom: 12px; right: 12px; background: rgba(0,0,0,0.7); color: white; padding: 8px 16px; border-radius: 20px; font-size: 0.9em; font-weight: 600; }
.after-image .label { left:12px; right:auto }
.drop-highlight { z-index:2; position: absolute; top: 0; bottom: 0; width: 50%; pointer-events: none; opacity: 0; transition: opacity .15s ease; background: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 0.08); }
.drop-highlight.left { left: 0; border-right: 2px dashed var(--accent-raw, var(--accent-default, #f0c33c)); }
.drop-highlight.right { right: 0; border-left: 2px dashed var(--accent-raw, var(--accent-default, #f0c33c)); }
.drop-highlight.active { opacity: 0.35; }
.slider-handle { position: absolute; top: 0; bottom: 0; width: 4px; background: var(--accent-raw, var(--accent-default, #f0c33c)); cursor: ew-resize; transform: translateX(-50%); user-select: none; -webkit-user-select: none; }
.handle-line { width: 100%; height: 100%; background: var(--accent-raw, var(--accent-default, #f0c33c)); box-shadow: 0 0 10px rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 0.5); }
.handle-circle { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 40px; height: 40px; background: var(--accent-raw, var(--accent-default, #f0c33c)); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2em; box-shadow: 0 0 15px rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 0.7); }
.comparison-container, .comparison-container * { user-select: none; -webkit-user-select: none; }

/* Tablet: slightly smaller compare area and more compact thumbnails */
@media (max-width: 768px) {
  .modern-gallery-4 { padding: 14px; }
  /* switch thumbnails to horizontal scroll row */
  .gallery-items { display: flex; gap: 8px; overflow-x: auto; padding: 6px 2px 10px; margin-bottom: 10px; }
  .gallery-items { scrollbar-width: thin; }
  .gallery-items::-webkit-scrollbar { height: 6px; }
  .gallery-items::-webkit-scrollbar-thumb { background: rgba(255,255,255,.15); border-radius: 6px; }
  .gallery-item { flex: 0 0 auto; width: 92px; }
  .image-wrapper picture { height: 72px; }
  .comparison-container { height: 280px; }
  .single-container { height: 280px; }
  .handle-circle { width: 30px; height: 30px; font-size: 1em; }
  .label { padding: 6px 12px; font-size: .8em; }
}
/* Phone: 2-column stable grid to avoid overly tall scroll, smaller handle */
@media (max-width: 480px) {
  .modern-gallery-4 { padding: 12px; }
  .gallery-items { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; overflow: visible; padding: 4px 0 8px; margin-bottom: 8px; }
  .gallery-item { width: auto; }
  .image-wrapper picture { height: 82px; }
  .comparison-container { height: 260px; }
  .single-container { height: 260px; }
  .handle-circle { width: 26px; height: 26px; font-size: .9em; }
}
.comparison-container { touch-action:pan-y }
@media (min-width:769px) { .image-wrapper picture { height:min(18dvh,200px) } .comparison-container,.single-container { height: min(48dvh,520px) } }
.comparison-container:focus-visible { outline-offset: -3px }
.comparison-container picture { pointer-events:none }
.gallery-item button { cursor:inherit; border-radius:12px }
@media (max-height:480px) and (orientation:landscape) {
  .modern-gallery-4 { padding:8px }
  .gallery-items { display:grid; grid-template-columns:repeat(4,1fr); margin:0; padding:0; gap:6px }
  .gallery-item { width:auto }
  .image-wrapper picture { height:16dvh }
  .comparison-section h3 { font-size:1rem; margin-bottom:4px }
  .single-container,.comparison-container { height:max(128px,calc(84dvh - 146px)) }
}
.comparison-frame { position:relative }
@media (max-width:380px) { .comparison-section h3 { font-size:1.12rem } }
</style>
