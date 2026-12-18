<template>
  <div class="CardGallery">
    <div v-for="(card, i) in photos" :key="card.name" class="card" :class="{ active: selected === i }">
      <button class="card__image" :aria-pressed="selected === i" @click="selected = selected === i ? null : i">
        <GalleryPhoto :name="card.name" :full="selected === i" />
        <span class="card__head">{{ card.title }}</span>
      </button>
      <FullPhotoButton v-if="selected === i" :photos="photos" :index="i" />
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import GalleryPhoto from './parts/GalleryPhoto.vue'
import FullPhotoButton from './parts/FullPhotoButton.vue'
import { useGallery } from './parts/gallery'

const { english } = useGallery()
const selected = ref(null)
const photos = computed(() => [
  { name: 'Alanya1', title: 'Alanya' },
  { name: 'Berge', title: english.value ? 'Mountains' : 'Berge' },
  { name: 'Himmel', title: english.value ? 'Sky' : 'Himmel' },
  { name: 'Himmel2', title: english.value ? 'Cloudy Sky' : 'Wolken' },
  { name: 'Wasserfall', title: english.value ? 'Waterfall' : 'Wasserfall' }
])
</script>
<style scoped>
.CardGallery { display:flex; gap:.45rem; height:min(72dvh,800px); overflow:hidden; border-radius:14px }
.card { flex:1; min-width:0; min-height:0; position:relative; transition:flex-grow .28s; overflow:hidden }
.card__image { display:block; width:100%; height:100% }
.card__image:focus-visible { outline-offset:-3px }
.card__head { position:absolute; bottom:0; left:0; padding:.65rem; background:#05111abd; writing-mode:vertical-rl; color:white }
.card.active, .card:focus-within { flex-grow:6 }
.card.active .card__head, .card:focus-within .card__head { writing-mode:horizontal-tb }
@media (hover:hover) {
  .CardGallery:not(:has(.active)) .card:hover { flex-grow:6 }
  .card:hover .card__head { writing-mode:horizontal-tb }
}
@media (min-width:800px) { .CardGallery { max-width:90%; transform:skew(3deg) } }
@media (max-width:600px) and (orientation:portrait) {
  .CardGallery { flex-direction:column; height:min(80dvh,720px) }
  .card__head { writing-mode:horizontal-tb; padding:.4rem }
}
</style>
