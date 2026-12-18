<template>
  <div class="grid-gallery" @keydown.esc="collapse">
    <button v-for="(photo, index) in photos" :key="photo.name" :class="{ enlarged: active === index }"
      :aria-label="photo.title" :aria-pressed="active === index" :inert="active !== null && active !== index"
      @click="active = active === index ? null : index">
      <GalleryPhoto :name="photo.name" :full="active === index" :contain="active === index" />
    </button>
    <FullPhotoButton v-if="active !== null" :photos="photos" :index="active" />
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useGallery } from './parts/gallery'
import GalleryPhoto from './parts/GalleryPhoto.vue'
import FullPhotoButton from './parts/FullPhotoButton.vue'

const { english } = useGallery()
const active = ref(null)
const photos = computed(() => [
  { name: 'Esel', title: english.value ? 'Donkey' : 'Esel' },
  ...Array.from({ length: 7 }, (_, i) => ({ name: 'Katze' + (i + 1), title: (english.value ? 'Cat ' : 'Katze ') + (i + 1) })),
  { name: 'Storch', title: english.value ? 'Stork' : 'Storch' }
])
function collapse(event) {
  if (active.value === null) return
  event.preventDefault()
  active.value = null
}
</script>
<style scoped>
.grid-gallery { position:relative; display:grid; grid-template-columns:repeat(3,1fr); grid-template-rows:repeat(3,1fr); max-width: min(100%,calc(100dvh - 88px)); aspect-ratio:1; gap:3px }
button:not(.open-photo) { min-width:0; min-height:0; overflow:hidden; border-radius:6px }
picture { transition:transform .22s }
button:not(.enlarged):hover picture { transform:scale(1.08) }
.enlarged { position:absolute; inset:0; z-index:1; background:#060d15 }
</style>
