<template>
  <div
    class="cookie-banner"
    :class="{ open: isOpen }"
    @mouseenter="onHover"
    @mouseleave="onLeave"
    @keydown.esc="closeBanner"
    ref="bannerRef"
  >
    <button class="cookie-icon" @click="keepOpen ? closeBanner() : keepOpen = true" :aria-expanded="String(isOpen)" :aria-label="lang === 'de' ? 'Lokale Daten' : 'Local data'">
      <span class="emoji" aria-hidden="true">🍪</span>
    </button>

    <div class="cookie-text" :inert="!isOpen" @focusin="keepOpen = true">
      <template v-if="lang === 'de'">
        <p>
          Deine Auswahl von Farbe und saisonalen Motiven bleibt <strong>auf deinem Gerät</strong>. Auf Wunsch merkt sich dein Browser gelesene Beiträge und Kontaktentwürfe.<br>
          Kein Tracking. Externe Ortsdaten lädst du bei Bedarf selbst.
          <RouterLink to="/datenschutz">Details</RouterLink>
        </p>
        <p class="actions">
          <button type="button" class="clear-link" @click="clearLocal">
            Lokale Daten löschen
          </button>
        </p>
      </template>
      <template v-else>
        <p>
          Your colour and seasonal preferences stay <strong>on your device</strong>. You can also choose to save read posts and contact drafts.<br>
          No tracking. External city data loads only on request.
          <RouterLink to="/privacy">Details</RouterLink>
        </p>
        <p class="actions">
          <button type="button" class="clear-link" @click="clearLocal">
            Clear local data
          </button>
        </p>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { RouterLink } from 'vue-router'

defineProps({ lang: { type: String, required: true } })
const bannerRef = ref(null)
const isHovering = ref(false)
const keepOpen = ref(false)
const isOpen = computed(() => isHovering.value || keepOpen.value)
let timer
function onHover() {
  clearTimeout(timer)
  isHovering.value = matchMedia('(hover: hover)').matches
}
function onLeave() {
  timer = setTimeout(() => { isHovering.value = false }, 3000)
}
function closeBanner() {
  if (bannerRef.value?.contains(document.activeElement)) bannerRef.value.querySelector('button').focus()
  isHovering.value = keepOpen.value = false
}
function outside(event) {
  if (!bannerRef.value?.contains(event.target)) closeBanner()
}
onMounted(() => document.addEventListener('click', outside))
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('click', outside)
})

function clearLocal() {
  // Clear only data owned by this website, then really reload the current URL.
  for (const key of ['preferred_lang', 'accent', 'intro_last_seen_ms', 'blog_read_flags', 'special_themes_enabled', 'contact_last_draft']) {
    try { localStorage.removeItem(key) } catch {}
  }
  for (const key of ['legal_pass', 'debugThemeOverride', 'contact_overlay_request', 'contact_last_draft']) {
    try { sessionStorage.removeItem(key) } catch {}
  }
  window.location.reload()
}
</script>

<style scoped>
.cookie-banner {
  position: fixed;
  left: 1rem;
  bottom: 1rem;
  width: 40px;          /* keep button footprint fixed */
  height: 40px;         /* keep button footprint fixed */
  color: #fff;
  z-index: 250; /* below hamburger (300) and nav (290), above glass (200) */
}

.cookie-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 9999px;
  background: var(--accent-raw, var(--accent-default, #f0c33c));
  color: #0a0a0a;
  border: 1px solid rgba(255,255,255,.25);
  box-shadow: 0 4px 16px rgba(0,0,0,.35);
  cursor: pointer;
}
.cookie-icon .emoji { display:block; font-size: 20px; line-height: 1; transform: translateY(1px); }
.cookie-icon:hover { filter: brightness(1.05); }

.cookie-text {
  position: absolute;
  left: 48px;           /* render to the right of the fixed icon */
  bottom: 0;
  max-width: calc(100vw - 80px); max-height: 80dvh; overflow-y: auto;
  width: clamp(280px, 42vw, 560px);  /* constant width; animate via scaleX */
  overflow-x: hidden;
  opacity: 0;
  transform: scaleX(0);
  transform-origin: left center;
  transition: opacity .25s ease, transform .25s ease, padding .25s ease;
  background: rgba(0,0,0,.7);
  border: 1px solid rgba(255,255,255,.12);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 0 .75rem;
  display: inline-block;
  color: #fff; /* base text in white for readability */
  white-space: normal;
  word-break: normal;
  overflow-wrap: anywhere;
  hyphens: auto;
  pointer-events: none;
  will-change: transform, opacity;
}
.cookie-text p { margin: .6rem .25rem; font-size: .9rem; line-height: 1.35; color: inherit; text-shadow: 0 1px 2px rgba(0,0,0,.6); -webkit-text-stroke: 0.2px rgba(0,0,0,.35); }
.cookie-text code { color: inherit; opacity: .95; }
.cookie-text a { color: inherit; text-decoration: underline; }
.cookie-text .clear-link { color: var(--accent-label, var(--accent-raw)); text-decoration: underline; font-weight: 600; }
.cookie-text .clear-link:hover { filter: brightness(1.1); }
.cookie-text .actions { margin-top: .25rem; }

.cookie-banner.open .cookie-text {
  opacity: 1;
  transform: scaleX(1);
  padding: .6rem .75rem;
  pointer-events: auto;
}

@media (max-width: 480px){
  .cookie-text p { font-size: .85rem }
}
@media (max-width: 760px) {
  .cookie-banner { position:absolute; bottom:max(1rem,env(safe-area-inset-bottom)) }
  .cookie-text { left:0; bottom:48px; max-width:calc(100vw - 32px); background:#07111ef7 }
}
</style>
