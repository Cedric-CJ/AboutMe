<template>
  <button type="button" class="open-photo" aria-haspopup="dialog"
    :aria-label="(english ? 'View full photo · ' : 'Foto vergrößern · ') + photos[index].title"
    @click.stop="showPhoto(photos, index)">
    <svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-linecap="round" stroke-width="2" fill="none" aria-hidden="true">
      <path d="M14 4h6v6M4 14v6h6M4 20 20 4"/>
    </svg>
  </button>
</template>
<script setup>
import { useGallery } from './gallery'
defineProps({ photos: Array, index: Number })
const { english, showPhoto } = useGallery()
</script>
<style scoped>
.open-photo { position:absolute; z-index:4; top:8px; right:8px; display:grid; place-items:center; width:44px; height:44px; background:#071322d9; color:white; border:1px solid #ffffff60; border-radius:50% }
.open-photo:hover { color:var(--accent-raw); border-color:currentColor }
</style>
