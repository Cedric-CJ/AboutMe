<template>
  <div class="BoxGallery">
    <div class="box" v-for="(box, i) in photos" :key="box.name" :class="{ active: selected === i }">
      <button class="placeholder" :aria-pressed="selected === i" @click="selected = selected === i ? null : i">
        <GalleryPhoto :name="box.name" :full="selected === i" />
        <span>{{ box.title }}</span>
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
  { name: 'BerlinerBär', title: english.value ? 'Berlin Bear' : 'Berliner Bär' },
  { name: 'Huhn', title: english.value ? 'Chicken' : 'Huhn' },
  { name: 'Ribe', title: english.value ? 'Ribe Viking Village' : 'Wikingerdorf in Ribe' },
  { name: 'Steg', title: english.value ? 'Pier with Boats' : 'Bootssteg' }
])
</script>
<style scoped>
.BoxGallery { display:flex; width:100%; padding:2%; gap:1% }
.box { flex:1; height:min(68dvh,600px); position:relative; overflow:hidden; transition:flex-grow .3s ease; min-width:0 }
.placeholder { display:block; width:100%; height:100%; overflow:hidden }
.placeholder:focus-visible { outline-offset:-3px }
.placeholder span {
  position:absolute; bottom:0; left:0; width:100%; font-size:clamp(1rem,3vh,2rem);
  color:white; background:#060d15ba; padding:.5em 0; z-index:2;
}
.box:is(.active,:focus-within) { flex-grow:2 }
@media (hover:hover) { .BoxGallery:not(:has(.active)) .box:hover { flex-grow:2 } }
@media (max-width:768px) {
  .BoxGallery { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; padding:0 }
  .box { height:min(36dvh,340px); border-radius:12px }
  .placeholder span { font-size:.95rem }
  .placeholder picture { transition:transform .25s }
  .box:is(.active,:focus-within) picture { transform:scale(1.2) }
}
</style>
