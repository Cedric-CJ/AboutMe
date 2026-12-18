<template>
  <section class="posts">
    <header>
      <h1>{{ english ? 'Updates' : 'Aktuelles' }}</h1>
      <p>{{ english ? 'What I’ve learned from automating processes, running my home server and travelling.' : 'Hier schreibe ich über Automatisierung, meinen Heimserver und meine Reisen.' }}</p>
      <label class="mt-3 inline-flex gap-2 items-center text-sm">
        <input type="checkbox" v-model="rememberRead" @change="saveRead">
        {{ english ? 'Remember read posts on this device' : 'Gelesene Beiträge auf diesem Gerät merken' }}
      </label>
    </header>
    <article v-for="post in posts" :id="post.id" :key="post.id" :class="{ expanded: open.has(post.id) }">
      <h2>
        <button :aria-expanded="open.has(post.id)" @click="toggle(post.id)">
          <span>
            <small>{{ post.topic || post.date }} <span v-if="read.has(post.id)">✓</span></small>
            {{ post.title }}<span v-if="season === 'winter' && open.has(post.id)" aria-hidden="true" class="spark">✦</span>
          </span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="m5 9 7 7 7-7"/>
          </svg>
        </button>
      </h2>
      <p v-if="post.summary" class="summary">{{ post.summary }}</p>
      <div v-show="open.has(post.id)" class="body">
        <HomeNetwork v-if="post.id === 'heimserver' && open.has(post.id)" :english="english" />
        <div v-for="(section, i) in post.sections" :key="i" :class="{ illustrated: section.video || section.image }">
          <video v-if="open.has(post.id) && section.video" controls playsinline muted autoplay @vue:mounted="playVideo" :src="media(section.video)" :aria-label="post.title" />
          <a v-else-if="open.has(post.id) && section.image" :href="media(section.image)" target="_blank" rel="noopener">
            <img :src="media(section.image)" :alt="post.title" decoding="async" loading="lazy" />
          </a>
          <p>{{ section.content.replace('{age}', age) }}</p>
        </div>
        <div v-if="post.linkUrl || post.contact" class="post-links">
          <RouterLink v-if="post.id === 'bachelorarbeit'" :to="english ? '/order-check' : '/bestellpruefung'">
            {{ english ? 'Try the order check' : 'Bestellprüfung selbst ausprobieren' }} →
          </RouterLink>
          <RouterLink v-if="post.contact" :to="english ? '/contact' : '/kontakt'">{{ post.contact }} →</RouterLink>
          <a v-if="post.linkUrl" :href="post.linkUrl" target="_blank" rel="noopener noreferrer">{{ post.linkText }} ↗</a>
        </div>
      </div>
    </article>
  </section>
</template>

<script setup>
import { inject, ref, computed, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { updates } from '../data/updates'
import de from '../data/BlogsDe.json'
import en from '../data/BlogsEng.json'

import HomeNetwork from '../components/HomeNetwork.vue'

const season = inject('season')
const age = inject('age')
const route = useRoute()
const english = computed(() => route.name === 'en-blog')
const posts = computed(() => english.value ? [...updates.en, ...en] : [...updates.de, ...de])
const media = path => import.meta.env.BASE_URL + path.slice(2)
const open = ref(new Set())
const read = ref(new Set())
const rememberRead = ref(false)
try {
  const flags = localStorage.getItem('blog_read_flags')
  rememberRead.value = flags !== null
  const saved = flags?.split(',').filter(Boolean) || []
  const legacy = ['cedric', 'tour', 'awe']
  read.value = new Set(saved.includes('1') ? legacy.filter((_, i) => saved[i] === '1') : saved)
} catch {}

function playVideo({ el }) {
  // Explicit play covers clips that start below the fold. Native controls remain usable if blocked.
  el.muted = true
  el.play().catch(() => {})
}

function toggle(id) {
  if (open.value.has(id)) return open.value.delete(id)
  open.value.add(id)
  read.value.add(id)
  if (rememberRead.value) saveRead()
}

function saveRead() {
  try {
    if (rememberRead.value) localStorage.setItem('blog_read_flags', [...read.value].join(','))
    else localStorage.removeItem('blog_read_flags')
  } catch {}
}

watch(() => route.hash, async hash => {
  const id = hash.slice(1)
  if (!posts.value.some(post => post.id === id)) return
  if (!open.value.has(id)) toggle(id)
  await nextTick()
  document.getElementById(id)?.scrollIntoView()
}, { immediate: true })
</script>

<style scoped>
.posts { max-width: 860px; margin: 1.5rem auto; color: #d3e2ec }
header { margin: 0 0 2rem }
h1 { font-size: clamp(2rem,4vw,3rem); color: white; font-weight: 750 }
article {
  scroll-margin-top: 5rem; border-radius: 18px; border: 1px solid #ffffff20;
  padding: clamp(1rem, 3vw, 1.75rem); margin: 1rem 0; background: #101f2ad9;
}
article:hover, article.expanded { border-color: rgba(var(--accent-rgb), .65) }
button { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: .8rem; text-align: left; font-weight: 700; font-size: clamp(1.15rem, 2vw, 1.5rem); color: white }
small { display: block; color: var(--accent-label, var(--accent-raw)); font: 600 .85rem monospace; margin-bottom: .45rem }
svg { flex-shrink: 0; transition: transform .18s; color: var(--accent-raw) }
.expanded svg { transform: rotate(180deg) }
.summary { margin-top: .75rem }
.body { display: grid; gap: 1rem; margin-top: 1rem; line-height: 1.65 }
a { color: var(--accent-label, var(--accent-raw)); text-decoration: underline; text-underline-offset: .2em }
img, video { width: 100%; max-height: 340px; object-fit: contain; border-radius: .75rem; background: #060c12 }
.post-links { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px }
.post-links a { padding-block:9px }
.illustrated { display: grid; align-items: start; gap: 1rem }
@media (min-width: 680px) { .illustrated { grid-template-columns: 32% 1fr } }
.spark { position:absolute; margin-left:.3em; color:#ffe595; animation:shine 1.35s ease-out both; pointer-events:none }
@keyframes shine {
  0%,100% { opacity:0; transform:scale(.3) rotate(-35deg) }
  32%,55% { opacity:1; transform:scale(1.15) rotate(15deg); text-shadow:0 0 12px #ffd26b }
}
@media (prefers-reduced-motion:reduce) { .spark { display:none } }
</style>
