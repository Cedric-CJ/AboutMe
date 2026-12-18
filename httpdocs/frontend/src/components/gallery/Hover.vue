<template>
  <div class="modern-gallery-1">
    <div class="gallery-grid">
      <button type="button" v-for="(image, i) in slides" :key="image.name" class="img-box"
        aria-haspopup="dialog" @click="showPhoto(slides, i)">
        <GalleryPhoto :name="image.name" />
        <span class="overlay">
          <span class="caption">
            <span class="title">{{ image.title }}</span>
            <span class="category">{{ image.category }}</span>
          </span>
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import GalleryPhoto from './parts/GalleryPhoto.vue'
import { useGallery } from './parts/gallery'

const { english: isEn, showPhoto } = useGallery()
const images = [
  { name: 'BerlinerBär', titleDe: 'Berliner Bär', catDe: 'Stadt', titleEn: 'Berlin Bear', catEn: 'City' },
  { name: 'Steg', titleDe: 'Steg', catDe: 'Landschaften', titleEn: 'Pier', catEn: 'Landscape' },
  { name: 'Ribe', titleDe: 'Ribe', catDe: 'Orte', titleEn: 'Ribe', catEn: 'Places' },
  { name: 'Storch', titleDe: 'Storch', catDe: 'Natur', titleEn: 'Stork', catEn: 'Nature' },
  { name: 'Esel', titleDe: 'Esel', catDe: 'Tiere', titleEn: 'Donkey', catEn: 'Animals' }
]

const slides = computed(() => images.map(i => ({
  name: i.name,
  title: isEn.value ? i.titleEn : i.titleDe,
  category: isEn.value ? i.catEn : i.catDe
})))

</script>

<style scoped>
.modern-gallery-1 {
  padding: 20px;
  background: rgba(10, 15, 20, 0.8);
  border-radius: 16px;
}

.gallery-grid {
  display:grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,260px),1fr));
  gap: 10px;
}

.img-box {
  position: relative;
  width: 100%; height: clamp(150px,28vh,260px); text-align:left;
  overflow: hidden;
  cursor: pointer;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  content-visibility: auto;
  contain-intrinsic-size: 250px 350px;
}

.img-box picture {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0);
  transition: background 0.3s ease;
  display: flex;
  align-items: flex-end;
  padding: 20px;
}

.caption {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
  color: white;
}

.caption .title {
  font-size: 1.2em;
  font-weight: bold;
  margin: 0;
}

.caption .category {
  display:block;
  font-size: 0.9em;
  opacity: 0.7;
  margin: 5px 0 0 0;
}

.img-box:hover picture {
  transform: scale(1.1);
}

.img-box:hover .overlay {
  background: rgba(0, 0, 0, 0.5);
}

.img-box:hover .caption {
  opacity: 1;
  transform: translateY(0);
}

.img-box:focus .caption { opacity:1; transform:none }
.img-box:focus .overlay { background:#0006 }
@media (hover:none) {
  .caption { opacity:1; transform:none }
  .overlay { background:linear-gradient(transparent,#000b) }
}
@media (max-width:600px) {
  .modern-gallery-1 { padding:0 }
  .gallery-grid { grid-template-columns: repeat(2,1fr) }
  .overlay { padding:10px }
  .caption .title { font-size:1rem }
}
</style>
