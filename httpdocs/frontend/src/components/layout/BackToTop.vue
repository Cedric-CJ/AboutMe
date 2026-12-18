<template>
  <Transition name="rise">
    <button v-if="visible" class="back-top" type="button" :aria-label="label" :title="label" @click="goUp">
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="24" cy="24" r="22" opacity=".22" stroke-width="2"/>
        <circle cx="24" cy="24" r="22" pathLength="100" stroke-width="2.5" stroke-dasharray="100"
          :stroke-dashoffset="100 - progress" transform="rotate(-90 24 24)"/>
        <path d="M24 33V15m-8 8 8-8 8 8" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/>
      </svg>
    </button>
  </Transition>
</template>
<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
defineProps({ label: String })
const visible = ref(false)
const progress = ref(0)
let frame
let observer
function measure() {
  frame = null
  const range = document.documentElement.scrollHeight - innerHeight
  visible.value = scrollY > Math.min(320, range * .55) && range > 0
  progress.value = range > 0 ? Math.max(0, Math.min(100, scrollY / range * 100)) : 0
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(measure)
}
function goUp() {
  document.querySelector('main')?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
onMounted(() => {
  observer = new ResizeObserver(schedule)
  observer.observe(document.querySelector('.app-root'))
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
})
onBeforeUnmount(() => {
  observer.disconnect()
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
})
</script>
<style scoped>
.back-top {
  position: fixed; bottom: calc(1rem + env(safe-area-inset-bottom)); right: max(1rem,env(safe-area-inset-right));
  z-index: 220; width: 48px; height: 48px; border-radius: 50%;
  color: var(--accent-raw); background: #0c1925; box-shadow: 0 5px 15px #0006;
  transition: transform .18s, opacity .18s;
}
.back-top:hover { transform: translateY(-3px) }
.rise-enter-from, .rise-leave-to { opacity: 0; transform: translateY(8px) }
</style>
