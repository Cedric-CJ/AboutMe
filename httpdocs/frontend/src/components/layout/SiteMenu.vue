<template>
  <header class="top-nav">
    <button class="menubutton" type="button" aria-controls="navMenu" aria-haspopup="dialog"
      :aria-expanded="opened" :aria-label="english ? 'Menu' : 'Menü'" @click="showMenu">
      <svg viewBox="0 0 32 32" width="32" height="32" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true">
        <path d="M12 9h15M5 16h22M5 23h12"/>
      </svg>
    </button>
    <dialog ref="panel" id="navMenu" :aria-label="english ? 'Menu' : 'Menü'" @close="opened = false"
      @click.self="panel.close()">
      <div class="drawer">
        <svg v-if="season === 'halloween'" class="web" width="60" height="60" viewBox="0 0 60 60" fill="none" stroke="#cbb7fd" aria-hidden="true">
          <path d="M0 0H60V60M60 0 5 21M60 0 19 41M60 0 39 55"/>
          <path d="M9 0Q15 6 13 18Q25 23 24 36Q37 35 42 47Q51 44 60 51M26 0Q30 6 29 12Q36 15 36 24Q45 23 48 31Q55 30 60 34M43 0Q46 3 44 6Q49 8 48 12Q53 12 54 16L60 17"/>
        </svg>
        <div class="drawer-head">
          <button type="button" class="dismiss" autofocus :aria-label="english ? 'Close menu' : 'Menü schließen'" @click="panel.close()">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19"/>
            </svg>
          </button>
          <BrandLogo class="menu-logo" />
        </div>
        <nav class="menu-links">
          <RouterLink v-for="item in links" :key="item.to" :to="item.to" @click="panel.close()">
            {{ item.label }}
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>
          </RouterLink>
          <button type="button" class="contact menu-contact-link" @click="contact">
            {{ english ? 'Contact' : 'Kontakt' }}
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>
            </svg>
          </button>
        </nav>
        <div class="preferences">
          <button type="button" class="lang-btn" @click="changeLanguage">
            {{ english ? 'Language' : 'Sprache' }}
            <span><img :src="english ? flagDe : flagEn" alt="">{{ english ? 'Deutsch' : 'English' }}</span>
          </button>
          <div class="colors" role="group" :aria-label="english ? 'Accent colour' : 'Akzentfarbe'">
            <button type="button" v-for="[color, de, en, hex] in colors" :key="color" :aria-label="english ? en : de"
              :aria-pressed="theme.activeAccent === hex"
              :style="{ '--swatch': hex }" @click="theme.setAccent(color)"/>
          </div>
          <label>
            {{ english ? 'Seasonal decorations' : 'Saisonale Motive' }}
            <input v-model="decorations" type="checkbox" role="switch">
          </label>
        </div>
      </div>
    </dialog>
  </header>
</template>

<script setup>
import { inject, computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import BrandLogo from '../BrandLogo.vue'
import { accentOptions, useThemeStore } from '../../stores/theme'
import flagDe from '@/assets/Pictures/flag-de-classic.svg'
import flagEn from '@/assets/Pictures/flag-us-classic.svg'

const props = defineProps({ english: Boolean })
const decorations = defineModel('decorations', { type: Boolean, required: true })
const emit = defineEmits(['contact'])
const route = useRoute()
const router = useRouter()
const theme = useThemeStore()
const season = inject('season')
const panel = ref(null)
const opened = ref(false)
const colors = computed(() => accentOptions(theme.seasonalAccent, theme.accent))
const links = computed(() => [
  ['home', 'Startseite', 'Home'], ['about', 'Über mich', 'About me'],
  ['gallery', 'Galerie', 'Gallery'], ['blog', 'Aktuelles', 'Updates'], ['projects', 'Projekte', 'Projects']
].map(([page, de, en]) => ({
  to: { name: (props.english ? 'en-' : 'de-') + page },
  label: props.english ? en : de
})))

function showMenu() {
  panel.value.showModal()
  opened.value = true
}
function changeLanguage() {
  const language = props.english ? 'de' : 'en'
  const translations = { 'de-impressum': 'en-publisher', 'en-publisher': 'de-impressum', 'de-datenschutz': 'en-privacy', 'en-privacy': 'de-datenschutz' }
  const name = translations[route.name] || language + String(route.name).slice(2)
  panel.value.close()
  router.push({ name: router.hasRoute(name) ? name : language + '-home', hash: route.hash })
}
function contact() {
  panel.value.close()
  emit('contact')
}
watch(() => route.fullPath, () => panel.value?.close())
</script>

<style scoped>
.menubutton, .dismiss {
  width: 48px; height: 48px; display: grid; place-items: center;
  background: #0a1623eb; border-radius: 50%; color: var(--accent-label);
}
.menubutton { position: fixed; top: max(14px,env(safe-area-inset-top)); left: 16px; z-index: 310 }
dialog {
  --start: translateX(-105%);
  position: fixed; inset: 0 auto auto 0; margin: 0; padding: 0;
  width: min(340px,100%); max-width: 100%; height: 100vh; height: 100dvh;
  max-height: 100%; background: #0b1825; color: #e7eff6; border: 0;
  border-right: 1px solid #ffffff20; overscroll-behavior: contain;
  box-shadow: 12px 0 44px #0005;
}
dialog[open] { animation: slide-in .26s cubic-bezier(.2,.8,.2,1) }
dialog::backdrop { background: #020910a6; animation: dim .22s ease-out }
@keyframes slide-in { from { transform: var(--start) } }
@keyframes dim { from { opacity: 0 } }
.web { position:absolute; top:0; right:0; opacity:.55; pointer-events:none }
.drawer { padding: max(14px,env(safe-area-inset-top)) 22px max(20px,env(safe-area-inset-bottom)) }
.drawer-head { display:flex; align-items:center; gap: 16px; margin: 0 0 20px -6px }
.menu-logo { width:122px; height:auto }
.menu-links { display:flex; flex-direction:column; gap: 3px }
.menu-links > *, .lang-btn, label {
  display:flex; align-items:center; justify-content:space-between;
  min-height: 50px; width:100%; padding: 0 14px; cursor:pointer;
}
.menu-links > * { font-size: 1.05rem; font-weight: 600; border-radius: 10px }
.menu-links a svg { opacity:.5 }
.menu-links a:hover { background:#ffffff0b }
.menu-links .router-link-active { background:rgba(var(--accent-rgb),.1); color:var(--accent-label) }
.menu-links .contact { margin-top:10px; background:var(--accent-raw); color:var(--accent-text) }
.preferences { margin-top:22px; border-top:1px solid #ffffff20; padding-top:12px; color:#c3d2e0; font-size:.94rem }
.lang-btn span { display:flex; align-items:center; gap:8px; color:white }
.lang-btn img { width:27px; height:19px; object-fit:cover; border-radius:4px }
.colors { display:flex; justify-content:space-between; padding:0 6px }
.colors button { display:grid; place-items:center; width:44px; height:44px }
.colors button::before { content:''; width:22px; height:22px; border-radius:50%; background:var(--swatch) }
.colors button[aria-pressed=true]::before { outline:2px solid white; outline-offset:3px }
input { accent-color:var(--accent-raw); width:20px; height:20px; cursor:pointer }
@media (max-width:640px), (pointer:coarse) and (max-height:480px) and (max-width:960px) {
  dialog { --start: translateY(-105%); width:100%; height:auto; max-height:100dvh; border-radius:0 0 20px 20px; border:0 }
  .drawer-head { margin-bottom:8px }
  .menu-links > * { min-height:44px }
  .preferences { margin-top:14px; padding-top:4px }
}
</style>
