<template>
  <div class="gallery-page">
    <h1>{{ english ? 'Photo gallery' : 'Fotogalerie' }}</h1>
    <section v-for="group in groups" :key="group.title">
      <h2>{{ group.title }}</h2>
      <div class="gallery-grid">
        <button v-for="item in group.items" :key="item.title" type="button" class="preview"
          aria-haspopup="dialog" @click="open(item)">
          <GalleryPhoto :name="item.src" />
          <span class="caption"><strong>{{ item.title }}</strong>{{ item.desc }}</span>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M7 17 17 7M7 7h10v10"/>
          </svg>
        </button>
      </div>
    </section>
    <dialog ref="dialog" :aria-label="selected?.title" @close="reset">
      <button v-show="!detail" class="close-gallery" type="button" :aria-label="english ? 'Close' : 'Schließen'" @click="dialog.close()">✕</button>
      <div class="stage">
        <Suspense v-if="selected">
          <component :is="selected.view" @detail="detail = $event" />
          <template #fallback><span role="status">{{ english ? 'Loading…' : 'Wird geladen…' }}</span></template>
        </Suspense>
      </div>
    </dialog>
    <PhotoViewer ref="viewer" :english="english" />
  </div>
</template>
<script setup>
import { provide, ref, shallowRef, computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'

import GalleryPhoto from '../components/gallery/parts/GalleryPhoto.vue'
import PhotoViewer from '../components/gallery/parts/PhotoViewer.vue'
import { viewerKey } from '../components/gallery/parts/gallery'

const viewer = ref(null)
provide(viewerKey, viewer)
const route = useRoute()
const english = computed(() => route.name === 'en-gallery')
const views = import.meta.glob('../components/gallery/*.vue')
function item(key, src, title, desc) {
  return { src, title, desc, view: defineAsyncComponent(views['../components/gallery/' + key + '.vue']) }
}
const groups = computed(() => {
  const en = english.value
  return [
    { title: en ? 'Photo collections' : 'Bildserien', items: [
      item('Hover', 'Ribe', 'Hover', en ? 'Places and nature' : 'Orte und Natur'),
      item('Masonry', 'Himmel', 'Masonry', en ? 'Open a photo' : 'Fotos vergrößern'),
      item('Thumbnail', 'Berge', en ? 'Slideshow' : 'Diashow', en ? 'From the sea to the mountains' : 'Vom Meer ins Gebirge'),
      item('Vergleich', 'Mond1', en ? 'Comparison' : 'Vergleich', en ? 'Compare photos of the Moon' : 'Mondbilder vergleichen')
    ] },
    { title: en ? 'Interactive galleries' : 'Interaktive Galerien', items: [
      item('SlideGallery', 'Alanya', en ? 'Cities' : 'Städte', en ? 'Explore four places' : 'Vier Orte entdecken'),
      item('CardGallery', 'Tokyostore', en ? 'Cards' : 'Karten', en ? 'Explore landscapes' : 'Landschaften aufklappen'),
      item('GridGallery', 'Schloss_Fürstlich_Drehna', en ? 'Grid' : 'Raster', en ? 'Nine animal portraits' : 'Neun Tierporträts'),
      item('BoxGallery', 'Side', en ? 'Boxes' : 'Boxen', en ? 'Zoom into details' : 'Details heranzoomen')
    ] }
  ]
})
const dialog = ref(null)
const selected = shallowRef(null)
const detail = ref(false)
function open(item) {
  selected.value = item
  dialog.value.showModal()
}
function reset() {
  selected.value = null
  detail.value = false
}
</script>
<style scoped>
.gallery-page { padding: clamp(.5rem, 3vw, 2rem) 0 }
h1 { font-size: clamp(2rem,4vw,3rem); font-weight: 750 }
h2 { font-size: 1.15rem; color: var(--accent-label); font-weight: 600; margin: 1.75rem 0 .8rem }
.gallery-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: clamp(.65rem,1.5vw,1.25rem) }
.preview { position: relative; border-radius: 16px; overflow: hidden; background: #101f2a; border: 1px solid #ffffff33; text-align: left; min-height: 12rem; aspect-ratio: 1.25; width: 100% }
.preview picture, .caption { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover }
.preview picture { transition: transform .25s ease }
.preview svg { position: absolute; top: .65rem; right: .65rem; background: #071322b5; border-radius: 50%; padding: 3px }
.preview:is(:hover,:focus-visible) picture { transform: scale(1.05) }
.preview:is(:hover,:focus-visible) { border-color: var(--accent-raw) }
.caption { background: linear-gradient(transparent 25%, #06111b75 50%, #050e16fc); display: flex; justify-content: flex-end; flex-direction: column; padding: clamp(.7rem,1.5vw,1rem); font-size: .88rem; line-height: 1.35; color: #e3edf6 }
strong { font-size: 1.15rem; margin-bottom: .15rem; color: white }
dialog { width: 100%; height: 100vh; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; background: #060d15; color: white; overscroll-behavior: contain }
.close-gallery { position: fixed; top: max(10px,env(safe-area-inset-top)); right: max(12px,env(safe-area-inset-right)); z-index: 20; width: 44px; height: 44px; background: #112539; border: 1px solid #ffffff55; border-radius: 50% }
.stage { display: flex; min-height: 100%; padding: 64px 12px 16px }
.stage > :deep(*) { margin: auto; width: min(100%,1200px); min-width: 0 }
@media (max-width: 880px) { .gallery-grid { grid-template-columns: repeat(2,minmax(0,1fr)) } }
@media (max-width: 500px) { .preview { aspect-ratio: .88; min-height: 10.5rem } .caption { font-size: .8rem } strong { font-size: 1.02rem } }
</style>
