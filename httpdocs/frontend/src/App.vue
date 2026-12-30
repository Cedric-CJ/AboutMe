<template>
  <div
    class="app-root min-h-screen text-foreground"
    :class="season"
    :style="{ '--site-bg-image': `url(${heroBg})` }"
  >
    <div v-if="booting" id="boot" role="status" @animationend.self="dismissIntro" @pointerdown="dismissIntro">
      <BrandLogo intro />
    </div>
    <div class="site-bg" aria-hidden="true" />

    <template v-if="season === 'winter'">
      <HolidaySnow />
      <div class="holiday-tree" aria-hidden="true"></div>
    </template>
    <SeasonBackdrop v-else-if="season" :season="season" />
    <SiteMenu :inert="showContact" :english="currentLang === 'en'" v-model:decorations="decorations"
      @contact="onContactOverlay" />

    <main :inert="showContact" tabindex="-1" class="app-main max-w-6xl mx-auto px-4 pt-10 pb-20">
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <Transition name="fade">
      <Contact v-if="showContact" :prefill="contactPrefill" @close="closeContactOverlay" />
    </Transition>

    <BackToTop v-if="!showContact" :label="currentLang === 'de' ? 'Nach oben' : 'Back to top'" />
    <Coockiebanner :inert="showContact" :lang="currentLang" />
    <Footer :inert="showContact" />
  </div>
</template>

<script setup>
import { nextTick, provide, defineAsyncComponent, computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import Footer from './components/layout/Footer.vue'
import BackToTop from './components/layout/BackToTop.vue'
import { seasonFor } from './season'
import Coockiebanner from './components/layout/Coockiebanner.vue'
import { defaultAccent, seasonalColors, useThemeStore } from './stores/theme'
import SiteMenu from './components/layout/SiteMenu.vue'
import BrandLogo from './components/BrandLogo.vue'
import HolidaySnow from './components/HolidaySnow.vue'
import SeasonBackdrop from './components/SeasonBackdrop.vue'
import { cedricAge } from './profile'
import heroBg from '@/assets/hero-bg.jpg'

const booting = ref(!matchMedia('(prefers-reduced-motion: reduce)').matches)
function dismissIntro() {
  booting.value = false
  window.removeEventListener('keydown', dismissIntro)
}
const Contact = defineAsyncComponent(() => import('./pages/Contact.vue'))
const store = useThemeStore()
const route = useRoute()
const currentLang = computed(() => String(route.name).startsWith('en-') ? 'en' : 'de')
const today = ref(new Date())
const decorations = ref(true)
try { decorations.value = localStorage.getItem('special_themes_enabled') !== 'false' } catch {}
watch(decorations, enabled => {
  try {
    if (enabled) localStorage.removeItem('special_themes_enabled')
    else localStorage.setItem('special_themes_enabled', 'false')
  } catch {}
})
const season = computed(() => {
  if (!decorations.value) return ''
  const preview = route.query.theme
  if (import.meta.env.DEV && preview === 'none') return ''
  if (import.meta.env.DEV && ['easter', 'halloween', 'winter'].includes(preview)) return preview
  return seasonFor(today.value)
})
watch(season, current => {
  document.documentElement.classList.toggle('holiday-theme', current === 'winter')
  store.seasonalAccent = seasonalColors[current] || defaultAccent
}, { immediate: true })
watch([season, () => store.activeAccent], ([current]) => store.applyAccent(current), { immediate: true })
provide('season', season)
provide('age', computed(() => cedricAge(today.value)))
let midnight
function updateSeason() {
  const now = new Date()
  today.value = now
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  midnight = setTimeout(updateSeason, tomorrow - now + 100)
}

const showContact = ref(false)
const contactPrefill = ref(null)
let contactTrigger
function onContactOverlay(event) {
  contactTrigger = document.activeElement
  contactPrefill.value = event?.detail || null
  showContact.value = true
}
onMounted(() => {
  updateSeason()
  if (booting.value) window.addEventListener('keydown', dismissIntro, { once: true })
  window.addEventListener('open_contact_overlay', onContactOverlay)
})
onBeforeUnmount(() => {
  document.documentElement.classList.remove('holiday-theme')
  window.removeEventListener('keydown', dismissIntro)
  clearTimeout(midnight)
  window.removeEventListener('open_contact_overlay', onContactOverlay)
})
function closeContactOverlay(){
  showContact.value = false
  contactPrefill.value = null
  nextTick(() => contactTrigger?.focus({ preventScroll: true }))
}
</script>

<style scoped>
.app-root { position:relative; min-height: 100dvh; display: flex; flex-direction: column; }
.app-main { flex: 1 0 auto; width: 100%; min-width: 0 }
.app-root > footer { margin-top: auto; }
.fade-enter-active, .fade-leave-active { transition: opacity .2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
:deep(.page-fade-enter-active),
:deep(.page-fade-leave-active) { transition: opacity .15s ease, transform .15s ease; }
:deep(.page-fade-enter-from),
:deep(.page-fade-leave-to) { opacity: 0; transform: translateY(8px); }

@media (min-width:1024px){
  .app-main{ padding-top: 2rem !important; padding-bottom: 0rem !important; }
}
@media (min-width:1024px) and (max-height: 700px){
  .app-main{ padding-top: .75rem !important; padding-bottom: .5rem !important; }
}

@media (max-width: 1280px) {
  .app-main:not(:has(.home-page)) { padding-top: 4.5rem !important }
}
</style>
