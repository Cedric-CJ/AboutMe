<template>
  <div class="modern-gallery-2">
    <div class="gallery-container">
      <button v-for="(image, i) in slides" :key="image.name" class="gallery-item" type="button"
        aria-haspopup="dialog" @click="showPhoto(slides, i)">
        <GalleryPhoto :name="image.name" />
        <span class="item-overlay">{{ image.title }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import GalleryPhoto from './parts/GalleryPhoto.vue'
import { useGallery } from './parts/gallery'

const { english, showPhoto } = useGallery()
const images = [
  ['Himmel', 'Himmel', 'Sky'],
  ['Himmel2', 'Himmel 2', 'Sky 2'],
  ['Wasserfall', 'Wasserfall', 'Waterfall'],
  ['Berge', 'Berge', 'Mountains'],
  ['Katze1', 'Katze 1', 'Cat 1'],
  ['Katze2', 'Katze 2', 'Cat 2'],
  ['Katze3', 'Katze 3', 'Cat 3'],
  ['Katze4', 'Katze 4', 'Cat 4'],
  ['Katze5', 'Katze 5', 'Cat 5'],
  ['Katze6', 'Katze 6', 'Cat 6'],
  ['Katze7', 'Katze 7', 'Cat 7'],
  ['Storch', 'Storch', 'Stork'],
  ['Ribe', 'Ribe', 'Ribe'],
  ['Steg', 'Steg', 'Pier'],
  ['BerlinerBär', 'Berliner Bär', 'Berlin Bear'],
  ['Alanya', 'Alanya', 'Alanya'],
  ['Side', 'Side', 'Side'],
  ['Tokyostore', 'Tokyo Store', 'Tokyo Store'],
]
const slides = computed(() => images.map(([name, de, en]) => ({ name, title: english.value ? en : de })))
</script>

<style scoped>
.modern-gallery-2 {
  padding: 20px;
  background: rgba(10, 15, 20, 0.8);
  border-radius: 16px;
}

.gallery-container {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(6, 1fr);
  gap: 0.5em;
  grid-auto-flow: dense; /* fill gaps nicely */
  height: max(540px, calc(100dvh - 120px));
  max-width: 1200px; /* center grid area on large screens */
  margin: 0 auto;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  content-visibility: auto;
  contain-intrinsic-size: 200px 200px;
}

.gallery-item:nth-child(6n + 1) { grid-column: span 2; grid-row: span 2; }
.gallery-item:nth-child(2) { grid-column: span 3; grid-row: span 3; }
.gallery-item:nth-child(4) { grid-column: span 1; grid-row: span 2; }

.gallery-item picture {
  width: 100%;
  min-height: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .2s ease;
}


.item-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0, 0, 0, 0.7);
  color: white; display: flex; align-items: center; justify-content: center;
  font-size: 1.5em; font-weight: bold; opacity: 0; transition: opacity 0.3s ease;
}

.gallery-item:hover picture { transform: scale(1.05); }
.gallery-item:is(:hover,:focus-visible) .item-overlay { opacity: 1; }

@media (max-width: 800px) {
  .modern-gallery-2 { padding: 0 }
  .gallery-container { grid-template-columns: repeat(3,minmax(0,1fr)); grid-template-rows: none; grid-auto-rows: clamp(90px,14dvh,150px); height:auto }
  .gallery-item:nth-child(n) { grid-column:auto; grid-row:auto }
  .item-overlay { font-size: 1rem }
}
</style>
