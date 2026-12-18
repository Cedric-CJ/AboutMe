import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'

export const viewerKey = Symbol('galleryViewer')

export function useGallery() {
  const route = useRoute()
  const english = computed(() => route.name === 'en-gallery')
  const viewer = inject(viewerKey)
  function showPhoto(photos, index) {
    viewer.value.open(photos, index)
  }
  return { english, showPhoto }
}

export function swipeStep(dx, dy) {
  if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return 0
  return dx < 0 ? 1 : -1
}

export function useSwipe(move) {
  let start
  let dragged = false
  return {
    onPointerdown(event) {
      dragged = !event.isPrimary
      if (!event.isPrimary || event.button !== 0) {
        start = null
        return
      }
      start = { id: event.pointerId, x: event.clientX, y: event.clientY }
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointercancel() { start = null; dragged = true },
    onPointerup(event) {
      if (!start || event.pointerId !== start.id) return
      const dx = event.clientX - start.x
      const dy = event.clientY - start.y
      start = null
      dragged = Math.abs(dx) > 10 || Math.abs(dy) > 10
      const step = swipeStep(dx, dy)
      if (step) move(step)
    },
    onClickCapture(event) {
      if (dragged && event.detail) event.stopImmediatePropagation()
      dragged = false
    }
  }
}
