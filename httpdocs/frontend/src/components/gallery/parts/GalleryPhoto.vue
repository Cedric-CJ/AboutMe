<template>
  <picture :class="{ loading: full && !loaded }">
    <source v-if="!fallback" type="image/avif" :srcset="files[path + '.avif']">
    <img :src="files[path + '.webp']" :alt="alt" :loading="full ? 'eager' : 'lazy'"
      :class="{ contain }" decoding="async" draggable="false" @load="loaded = true" @error="onError">
  </picture>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

// Import URLs only. Even small files stay out of the JavaScript bundle.
const files = import.meta.glob([
  '../../../assets/Pictures/web/*.{avif,webp}',
  '../../../assets/Pictures/web/thumb/*.{avif,webp}',
  '!../../../assets/Pictures/web/{me,virtual-pet}.webp'
], { eager: true, import: 'default', query: '?no-inline' })
const props = defineProps({
  name: { type: String, required: true },
  alt: { type: String, default: '' },
  full: Boolean,
  contain: Boolean
})
const path = computed(() => '../../../assets/Pictures/web/' + (props.full ? '' : 'thumb/') + props.name)
const fallback = ref(false)
const loaded = ref(false)
watch(path, () => {
  fallback.value = false
  loaded.value = false
})
function onError() {
  if (!fallback.value) fallback.value = true
  else loaded.value = true
}
</script>

<style scoped>
picture, img { display:block; width:100%; height:100%; min-width:0; min-height:0 }
img { object-fit:cover; user-select:none }
.contain { object-fit:contain }
.loading { position:relative }
.loading::after {
  content:""; position:absolute; top:50%; left:50%; width:28px; height:28px; margin:-14px;
  opacity:0; border-radius:50%; border:3px solid #ffffff50; border-top-color:var(--accent-raw);
  animation:spin .85s linear .35s infinite;
}
@keyframes spin { from { opacity:1 } to { opacity:1; transform:rotate(360deg) } }
</style>
