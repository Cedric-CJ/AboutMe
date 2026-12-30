<template>
  <figure aria-labelledby="network-title">
    <figcaption>
      <h3 id="network-title">{{ english ? 'My home network' : 'Mein Heimnetz' }}</h3>
      <span>{{ english ? 'Current setup' : 'Aktuell' }}</span>
    </figcaption>
    <p class="hint">{{ english ? 'Select a component to see how it connects to the others.' : 'Wähle eine Komponente aus, um zu sehen, wie sie mit den anderen zusammenspielt.' }}</p>
    <section v-for="group in groups" :key="group.id" :class="group.id">
      <h4>{{ group.heading }}</h4>
      <div class="nodes">
        <button v-for="node in group.items" :key="node.title" type="button" aria-haspopup="dialog"
          :aria-label="node.title + ' · ' + node.note" @click="select(node)">
          <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path :d="icons[node.icon]"/>
          </svg>
          <strong>{{ node.title }}</strong>
          <span>{{ node.note }}</span>
        </button>
      </div>
    </section>
    <dialog ref="panel" aria-labelledby="component-title" @click.self="panel.close()">
      <div v-if="selected" class="details">
        <header>
          <h3 id="component-title">{{ selected.title }}</h3>
          <button type="button" autofocus :aria-label="english ? 'Close' : 'Schließen'" @click="panel.close()">✕</button>
        </header>
        <strong>{{ selected.note }}</strong>
        <p>{{ selected.detail }}</p>
        <h4>{{ english ? 'Official guides' : 'Offizielle Anleitungen' }}</h4>
        <a v-for="[title, url] in selected.links" :key="url" :href="url" target="_blank" rel="noopener noreferrer">
          {{ title }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </dialog>
  </figure>
</template>

<script setup>
import { computed, nextTick, ref, shallowRef } from 'vue'
import { networkGroups } from '../data/homeNetwork'

const props = defineProps({ english: Boolean })
const groups = computed(() => networkGroups(props.english))
const selected = shallowRef(null)
const panel = ref(null)
async function select(node) {
  selected.value = node
  await nextTick()
  panel.value?.showModal()
}
const icons = {
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M11 18h2',
  pc: 'M4 4h16v12H4zM2 19h20',
  globe: 'M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
  chip: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  photo: 'M3 4h18v16H3zM3 17l5-5 4 4 4-6 5 6M8 8h1',
  box: 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  shield: 'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6',
  bell: 'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 20q2 3 4 0',
  disk: 'M2 14 6 5h12l4 9M2 14h20v6H2zM6 17h2',
  sd: 'M5 8l6-6h8v20H5zM11 6v3m4-3v3',
  history: 'M3 5v6h6M3 11a9 9 0 1 1 2 7M12 7v5l3 2'
}
</script>

<style scoped>
figure {
  --wire:#68daca; padding:clamp(12px,3vw,24px); border:1px solid #ffffff24; border-radius:16px;
  background:#081520; color:#c1d6e5; line-height:1.45; min-width:0;
}
figcaption, header, .details a { display:flex; align-items:center; justify-content:space-between; gap:8px }
figcaption { flex-wrap:wrap }
figcaption span { font-size:.8rem; color:var(--wire); border:1px solid #68daca50; border-radius:20px; padding:3px 10px }
h3 { font-weight:700; font-size:1.22rem; color:white }
.hint { margin:6px 0 18px; font-size:.9rem }
h4 { font-size:.76rem; letter-spacing:.08em; text-transform:uppercase; font-weight:650; color:var(--wire); margin-bottom:8px }
section { position:relative }
section + section { margin-top:26px }
section + section::before { content:''; position:absolute; left:50%; top:-26px; width:2px; height:18px; background:var(--wire) }
section + section::after { content:''; position:absolute; left:calc(50% - 4px); top:-15px; width:10px; height:10px; border:solid var(--wire); border-width:0 2px 2px 0; transform:rotate(45deg) }
.services { --wire:#80c8ff }
.storage { --wire:#ffd584 }
.nodes { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px }
.nodes button {
  position:relative; padding:12px 4px; background:#132636; border:1px solid #ffffff20; border-radius:11px;
  display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center;
}
.nodes button::after { content:'+'; position:absolute; top:2px; right:8px; color:var(--wire); font-weight:600 }
.nodes button:is(:hover,:focus-visible) { border-color:var(--wire); background:#193549 }
.nodes svg { color:var(--wire); margin-bottom:5px }
.nodes strong { font-weight:650; color:white; font-size:.92rem }
.nodes span { font-size:.8rem }
.services button:first-child { grid-column:1/-1; background:linear-gradient(115deg,#18374b,#112330); border-color:#80c8ff80 }
.services button:first-child strong { font-size:1.05rem }
dialog { width:min(calc(100vw - 28px),480px); max-width:none; max-height:88dvh; padding:0; margin:auto; color:#d5e0ec; background:#102333; border:1px solid #ffffff33; border-radius:18px; overscroll-behavior:contain }
dialog::backdrop { background:#020910c9 }
.details { padding:clamp(16px,4vw,25px) }
.details header button { flex:none; width:44px; height:44px; background:#ffffff0b; border:1px solid #ffffff30; border-radius:50% }
.details strong { font-weight:500; color:var(--wire) }
.details p { margin:16px 0 22px; line-height:1.6 }
.details a { min-height:46px; border-top:1px solid #ffffff20; color:white; font-size:.94rem; padding:8px 0 }
.details a:hover, .details a span { color:var(--accent-label) }
@media (max-width:710px) {
  .nodes { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:480px) {
  figure { margin-inline:-9px; padding:12px 8px }
  .nodes { gap:5px }
  .nodes strong { font-size:.84rem }
  .nodes span { font-size:.76rem }
  .nodes button::after { right:5px }
  .nodes button { padding:10px 3px }
  .services button:first-child span { max-width:22ch }
  h3 { font-size:1.04rem }
}
</style>
