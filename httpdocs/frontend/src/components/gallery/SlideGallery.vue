<template>
  <div id="SlideGallery">
    <div v-for="(item, index) in localizedInfo" :key="index" class="slide" :tabindex="slideStates[index] === 'anim-out' ? -1 : 0"
      :role="slideStates[index] === 'active' ? 'group' : 'button'" :aria-label="item.city" @keydown.space.self.prevent="onSlideClick(index)" @keydown.enter.self="onSlideClick(index)" :class="slideStates[index]" @click="onSlideClick(index)">
      <GalleryPhoto class="image" :name="item.name" :full="slideStates[index] === 'active'" />
      <FullPhotoButton v-if="slideStates[index] === 'active'" :photos="photos" :index="index" />
      <div class="overlay"></div>
      <div class="content">
        <h2 class="title" :data-title="item.city">{{ item.city }}</h2>
        <div class="emblem" :style="{ backgroundImage: 'url(' + item.emblem + ')' }"></div>
        <div class="city-info" :class="{ 'is-live': liveApplied[index] }">
          <div class="info-head">
            <h3 class="live-title">{{ currentTexts.currentTitle }}</h3>
            <span v-if="liveApplied[index]" class="live-badge">Live</span>
          </div>
          <ul>
            <li class="country-line">
              <img class="flag" :src="item.emblem" alt="" />
              <span><strong>{{ currentTexts.country }}</strong> {{ item.country }}</span>
            </li>
            <li class="population"><strong>{{ currentTexts.population }}</strong> {{ item.population }}</li>
            <li class="area"><strong>{{ currentTexts.area }}</strong> {{ item.area }}</li>
            <li v-if="item.founded" class="founded"><strong>{{ currentTexts.founded }}</strong> {{ item.founded }}</li>
            <li class="currency"><strong>{{ currentTexts.currency }}</strong> {{ item.currency }}</li>
            <li class="conversion"><strong>{{ currentTexts.conversion }}</strong> {{ item.conversion }}</li>
            <li v-if="item.density"><strong>{{ currentTexts.density }}</strong> {{ item.density }}</li>
            <li v-if="item.region"><strong>{{ currentTexts.region }}</strong> {{ item.region }}</li>
            <li v-if="item.timezone"><strong>{{ currentTexts.timezone }}</strong> {{ item.timezone }}</li>
            <li v-if="item.coordinates"><strong>{{ currentTexts.coordinates }}</strong> {{ item.coordinates }}</li>
            <li v-if="item.elevation"><strong>{{ currentTexts.elevation }}</strong> {{ item.elevation }}</li>
            <li v-if="item.website"><strong>{{ currentTexts.website }}</strong> <a class="plain-link" :href="item.website" target="_blank" rel="noopener noreferrer">{{ shortUrl(item.website) }}</a></li>
            <li v-if="item.wikipedia"><strong>{{ currentTexts.wikipedia }}</strong> <a class="plain-link" :href="item.wikipedia" target="_blank" rel="noopener noreferrer">{{ shortUrl(item.wikipedia) }}</a></li>
          </ul>
          <template v-if="slideStates[index] === 'active' && !liveApplied[index]">
            <p class="mt-2 text-sm">{{ language === 'de'
              ? 'Beim Laden erhält Wikidata deine IP-Adresse' + (item.code === 'EUR' ? '.' : ', für den Wechselkurs auch Frankfurter.')
              : 'Loading shares your IP address with Wikidata' + (item.code === 'EUR' ? '.' : ' and with Frankfurter for the exchange rate.') }}</p>
            <a class="underline text-sm" :href="language === 'de' ? '/datenschutz' : '/privacy'" target="_blank" rel="noreferrer">{{ language === 'de' ? 'Datenschutz' : 'Privacy' }}</a>
            <button type="button" class="my-2 block underline" :disabled="pending.has(index)" @click.stop="loadCity(index)">
              {{ pending.has(index) ? (language === 'de' ? 'Wird geladen…' : 'Loading…') : (language === 'de' ? 'Externe Ortsdaten und Kurse laden' : 'Load external city data and rates') }}
            </button>
          </template>
          <p v-if="failed.has(index)" role="alert">{{ language === 'de' ? 'Einige Daten fehlen. Versuche es später erneut.' : 'Some data is unavailable. Please try again later.' }}</p>
          <div class="info-foot"><small>
            <a :href="`https://www.wikidata.org/wiki/${item.qid}`" target="_blank" rel="noopener noreferrer">{{ language==='en' ? 'Source: Wikidata' : 'Quelle: Wikidata' }}</a>
            <template v-if="item.code !== 'EUR'"> · <a href="https://frankfurter.dev/" target="_blank" rel="noopener noreferrer">{{ language === 'de' ? 'EZB-Kurse' : 'ECB rates' }}</a></template>
          </small></div>
        </div>
      </div>
      <button :aria-label="language === 'de' ? 'Zurück' : 'Back'" class="btn-close" @click.stop="onClose(index)" v-show="slideStates[index] === 'active'"></button>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive, computed, onBeforeUnmount } from 'vue'
import GalleryPhoto from './parts/GalleryPhoto.vue'
import FullPhotoButton from './parts/FullPhotoButton.vue'
const emit = defineEmits(['detail'])
import turkey from '@/assets/Pictures/Gallery/Slide/turkey.svg'
import tokyoflagge from '@/assets/Pictures/Gallery/Slide/tokyo.svg'
import deutschland from '@/assets/Pictures/Gallery/Slide/deutschland.svg'

import { useRoute } from 'vue-router'
const route = useRoute()
const language = computed(() => route.name === 'en-gallery' ? 'en' : 'de')
const currentTexts = computed(() => language.value === 'en' ? {
  currentTitle: 'City information',
  country: 'Country:', founded: 'Inception according to Wikidata:', population: 'Population:', area: 'Area:', currency: 'Currency:', conversion: 'Exchange rate:',
  density: 'Density:', region: 'Region:', timezone: 'Time zone:', coordinates: 'Coordinates:', elevation: 'Elevation:', website: 'Website:', wikipedia: 'Wikipedia:'
} : {
  currentTitle: 'Ortsinformationen',
  country: 'Land:', founded: 'Gründungsjahr laut Wikidata:', population: 'Einwohner:', area: 'Fläche:', currency: 'Währung:', conversion: 'Wechselkurs:',
  density: 'Bevölkerungsdichte:', region: 'Region:', timezone: 'Zeitzone:', coordinates: 'Koordinaten:', elevation: 'Höhe:', website: 'Website:', wikipedia: 'Wikipedia:'
})
// Dated local figures from the linked Wikidata entries. Tokyo refers to the prefecture.
const info = ref([
  { city: 'Alanya', name: 'Alanya', emblem: turkey, qid: 'Q171810', code: 'TRY', people: 364180, year: 2022, km2: 1598.51 },
  { city: 'Fürstlich Drehna', name: 'Schloss_Fürstlich_Drehna', emblem: deutschland, qid: 'Q1483579', code: 'EUR', km2: 20.85 },
  { city: 'Side', name: 'Side', emblem: turkey, qid: 'Q152405', code: 'TRY', people: 13596, year: 2021 },
  { city: 'Tokyo', name: 'Tokyostore', emblem: tokyoflagge, qid: 'Q1490', code: 'JPY', people: 14264798, year: 2022, km2: 2194.05 }
])
const localizedInfo = computed(() => {
  const en = language.value === 'en'
  const nf = new Intl.NumberFormat(language.value)
  return info.value.map(item => ({
    ...item,
    city: item.code === 'JPY' ? (en ? 'Tokyo Prefecture' : 'Präfektur Tokio') : item.city,
    country: { TRY: en ? 'Turkey' : 'Türkei', EUR: en ? 'Germany' : 'Deutschland', JPY: 'Japan' }[item.code],
    currency: new Intl.NumberFormat(language.value, { style:'currency', currency:item.code, currencyDisplay:'name' })
      .formatToParts(1).find(part => part.type === 'currency').value,
    conversion: item.conversion || '—',
    population: item.population || (item.people ? nf.format(item.people) + ' (' + item.year + ')' : '—'),
    area: item.area || (item.km2 ? nf.format(item.km2) + ' km²' : '—')
  }))
})
const photos = computed(() => localizedInfo.value.map(item => ({ name: item.name, title: item.city })))
const slideStates = ref(info.value.map(() => 'anim-in'))
// Holds dynamic data fetched per city
const controller = new AbortController()
const pending = reactive(new Set())
const failed = reactive(new Set())
onBeforeUnmount(() => controller.abort())
async function request(url) {
  const response = await fetch(url, { signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
  if (!response.ok) throw new Error('Data unavailable')
  return response.json()
}
const liveApplied = ref(info.value.map(() => false))
function onSlideClick(index){
  if (slideStates.value[index] !== 'active' && !slideStates.value.some(s => s === 'active')) {
    slideStates.value[index] = 'active'
    slideStates.value = slideStates.value.map((s,i) => i!==index ? 'anim-out' : s)
    emit('detail', true)
  }
}
function loadCity(index) {
  if (liveApplied.value[index] || pending.has(index)) return
  pending.add(index)
  failed.delete(index)
  Promise.allSettled([fetchLiveData(index), fetchExchangeRate(index)]).then(results => {
    pending.delete(index)
    if (results.every(result => result.status === 'fulfilled')) liveApplied.value[index] = true
    else failed.add(index)
  })
}
function onClose(index){
  slideStates.value[index] = 'last-viewed'
  slideStates.value = slideStates.value.map((s,i) => i!==index ? 'anim-in' : s)
  emit('detail', false)
}

async function fetchLiveData(index) {
    const item = info.value[index]
    const api = 'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&origin=*'
    const data = await request(api + '&props=claims|sitelinks&ids=' + item.qid)
    const entity = data?.entities?.[item.qid]
    if (!entity?.claims) throw new Error('No city data')
    const getClaim = p => entity.claims[p]?.[0]?.mainsnak?.datavalue?.value
    const formatNumber = n => new Intl.NumberFormat(language.value).format(Number(n))
    const date = claim => claim.qualifiers?.P585?.[0]?.datavalue?.value?.time || ''
    const latest = (entity.claims.P1082 || []).filter(c => c.rank !== 'deprecated' && date(c))
      .sort((a,b) => date(b).localeCompare(date(a)))[0]
    const pop = Number(latest?.mainsnak?.datavalue?.value?.amount)
    const areaClaim = getClaim('P2046')
    const area = areaClaim?.unit?.endsWith('/Q712226') ? Number(areaClaim.amount) : NaN
    if (Number.isFinite(pop)) item.population = formatNumber(pop) + ' (' + date(latest).slice(1,5) + ')'
    if (area > 0) item.area = formatNumber(area) + ' km²'
    if (Number.isFinite(pop) && area > 0) item.density = formatNumber(Math.round(pop / area)) + ' / km²'
    const inception = getClaim('P571')
    const year = /^([+-])(\d+)-/.exec(inception?.time)
    if (year && inception.precision >= 9) {
      item.founded = Number(year[2]) + (year[1] === '-' ? (language.value === 'de' ? ' v. Chr.' : ' BC') : '')
    }

    // Coordinates (P625)
    let coordinates = null
    const coord = getClaim('P625')
    if (coord && typeof coord.latitude === 'number' && typeof coord.longitude === 'number'){
      const nf = new Intl.NumberFormat(language.value==='en'?'en':'de', { maximumFractionDigits: 4 })
      coordinates = `${nf.format(coord.latitude)}, ${nf.format(coord.longitude)}`
    }

    // Elevation (P2044)
    let elevation = null
    const elev = entity?.claims?.P2044?.[0]?.mainsnak?.datavalue?.value
    if (elev?.unit?.endsWith('/Q11573')){
      const meters = parseFloat(elev.amount)
      if (isFinite(meters)) elevation = `${Math.round(meters)} m`
    }

    // Website (P856)
    let website = null
    const web = entity?.claims?.P856?.[0]?.mainsnak?.datavalue?.value
    if (typeof web === 'string' && /^https:\/\//i.test(web)) website = web

    // Wikipedia sitelink
    let wikipedia = null
    const sitelinks = entity?.sitelinks || {}
    const sitePreferred = (language.value==='en' ? 'enwiki' : 'dewiki')
    const mkWikiUrl = (site) => {
      const s = sitelinks?.[site]
      if (!s) return null
      const lang = site.replace('wiki','')
      return `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(s.title)}`
    }
    wikipedia = mkWikiUrl(sitePreferred) || mkWikiUrl('dewiki') || mkWikiUrl('enwiki') || null

    Object.assign(item, { coordinates, elevation, website, wikipedia })
    const region = getClaim('P131')?.id
    const timezone = getClaim('P421')?.id
    const ids = [region, timezone].filter(id => /^Q[0-9]+$/.test(id))
    if (ids.length) {
      const result = await request(api + '&props=labels&languages=de|en&ids=' + ids.join('|'))
      const label = id => result.entities[id]?.labels[language.value]?.value
      item.region = label(region)
      item.timezone = label(timezone)
    }
}

// Display helper: make long URLs shorter for display while keeping them clickable
function shortUrl(u){
  try{
    const url = new URL(u)
    const host = url.hostname.replace(/^www\./,'')
    const path = url.pathname.replace(/\/$/, '')
    const shown = `${host}${path ? path : ''}`
    return shown.length > 36 ? shown.slice(0,33) + '…' : shown
  }catch{ return u }
}

async function fetchExchangeRate(index) {
  const item = info.value[index]
  if (item.code === 'EUR') {
    item.conversion = '1 € = 1 €'
    return
  }
  const [quote] = await request('https://api.frankfurter.dev/v2/rates?base=EUR&providers=ECB&quotes=' + item.code)
  if (quote?.quote !== item.code || !Number.isFinite(quote.rate)) throw new Error('No exchange rate')
  const rate = new Intl.NumberFormat(language.value, { maximumFractionDigits: 2 }).format(quote.rate)
  item.conversion = `1 € = ${rate} ${item.code} (${quote.date})`
}
</script>
<style scoped>
#SlideGallery{ display:flex; align-items:stretch; justify-content:center; height:calc(100dvh - 90px); width:100% }
.slide{ position:relative; flex:1; min-height:0; min-width:0; overflow:hidden; cursor:pointer; transition:flex-grow .35s ease; --overlayW: 32%; }
.image{ position:absolute; top:0; left:0; height:100%; width:100%; background:#09121d; pointer-events:none; transition:transform .6s ease, opacity .3s ease }
.overlay{ position:absolute; top:0; left:0; height:100%; width:100%; background-image:linear-gradient(rgba(20,20,20,.6), rgba(20,20,20,0)); background-size:100% 200%; opacity:1; pointer-events:none; transition:opacity .3s ease }
.content{ position:absolute; top:0; left:0; height:100%; width:100%; pointer-events:none }

.content .title{ position:absolute; top:10px; left:0; right:0; height:48px; box-sizing:border-box; font-size:1.6em; text-align:center; text-shadow:0 2px 2px #2f2f2f; color:#e5e5e5; opacity:0; transition:opacity .3s ease, transform .3s ease }
.content .title:after{ position:absolute; top:0; left:0; right:0; height:0; display:block; content:attr(data-title); overflow:hidden; color:#fff; transition:height .45s ease }
.content .title:before{ position:absolute; bottom:8px; display:block; content:""; height:2px; 
  left: var(--overlayW); width: calc(100% - var(--overlayW) - 4%);
  background:white; transform-origin:left; transform:scaleX(0); transition:transform .6s ease }
.content .emblem{ position:absolute; height:160px; width:25%; opacity:0; transform:translateY(100px); transition:opacity .5s ease, transform .5s ease; background-position:center; background-repeat:no-repeat; background-size:contain }
.content .city-info{ position:absolute; top:70px; left:20px; padding:0 16px; font-size:clamp(.9rem, 1.1vw, 1rem); color:white; text-shadow:0 1px 3px rgba(0,0,0,.7);
  min-width: 260px; max-width: min(520px, 32vw);
  max-height: calc(100% - 120px); overflow:auto; line-height: 1.35;
  opacity:0; transition:opacity .4s ease, transform .4s ease; pointer-events:auto }

.content .city-info .info-head{ display:flex; align-items:center; justify-content:space-between; margin-bottom:8px }
.content .city-info .live-title{ margin:0 0 6px 0; font-size:1.1em; font-weight:700; letter-spacing:.2px }
.content .city-info .live-badge{ font-size:.75em; padding:.2em .5em; border-radius:999px; background: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .15); color: var(--accent-label); border:1px solid rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .35) }
.content .city-info ul{ list-style:none; padding:0; margin:0 }
.content .city-info li{ position:relative; margin:.2rem 0; text-align:left; opacity:0; transform:translateX(-20px); transition:opacity .3s ease, transform .3s ease; overflow-wrap: anywhere }
.content .city-info .country-line{ display:flex; align-items:center; gap:.5rem; margin-top:.15rem }
.content .city-info .country-line .flag{ width:22px; height:22px; object-fit:contain; filter: drop-shadow(0 1px 1px rgba(0,0,0,.4)) }
.content .city-info .plain-link{ color:#fff; text-decoration: underline; pointer-events:auto }

.btn-close{ position:absolute; z-index:100; pointer-events:none;
  /* Responsive sizing and insets */
  --sz: clamp(32px, 5vw, 64px);
  --inset: clamp(20px, 3vw, 40px);
  top: var(--inset); right: var(--inset); height: var(--sz); width: var(--sz);
}
.btn-close:before,.btn-close:after{
  position:absolute; top:50%; left:50%; display:block; content:"";
  width: 74%; height: clamp(3px, .6vw, 6px); background-color:white; border-radius:3px; opacity:0;
  cursor:pointer; transition:opacity .3s ease, transform .3s ease;
}
.btn-close:after{ transform: translate(-50%, -50%) rotate(45deg) }
.btn-close:before{ transform: translate(-50%, -50%) rotate(-45deg) }
.slide:hover:not(.active):not(.anim-out) .image{ transform:scale(1.06) }
.slide:hover:not(.active):not(.anim-out) .overlay{ opacity:.5 }
.slide:hover:not(.active):not(.anim-out) .content .title{ opacity:1; transform:translateY(10px) }
.slide:hover:not(.active):not(.anim-out) .content .title:after{ height:100% }
.slide.last-viewed .content .city-info{ transition-delay:0s }
.slide.last-viewed .content .city-info li:nth-of-type(1){ transition-delay:.05s }
.slide.last-viewed .content .city-info li:nth-of-type(2){ transition-delay:.1s }
.slide.last-viewed .content .city-info li:nth-of-type(3){ transition-delay:.15s }
.slide.last-viewed .content .emblem{ transition-delay:0s }
.slide.active{ cursor:default; flex:4 }
.slide.anim-out{ flex:0 }
.slide.active .overlay{ width: var(--overlayW); background-size:100% 100%; transition:opacity .3s ease }
.slide.active .content{ position:absolute; top:0; left:0; height:100%; width:100% }
.slide.active .content .title{ opacity:1; transform:translateY(10px) }
.slide.active .content .title:after{ height:100% }
.slide.active .content .title:before{ transform:scaleX(1) }
.slide.active .content .city-info{ opacity:1; transform:translateX(0) }
.slide.active .content .city-info li{ opacity:1; transform:translateX(0) }
.slide.active .content .emblem{ opacity:.8; transform:translateY(80px) }
.slide.active .btn-close{ cursor:pointer; pointer-events:auto }
.slide.active .btn-close:before,.slide.active .btn-close:after{ opacity:1 }

/* Mobile adjustments */
@media (max-width: 640px){
  .slide{ --overlayW: 100%; }
  .content .title:before{ left:20%; width:60%; }
  .content .city-info{ left:16px; right:16px; max-width: calc(100% - 32px); }
}

.slide:not(.active) .city-info { visibility:hidden }
.slide.active .city-info { background:#060e18da; border-radius:12px; padding:14px; min-width:0 }
@media (max-width: 700px) {
  #SlideGallery { flex-direction:column }
  .content .title { opacity:1; font-size:1.15rem }
  .slide.active .content .city-info { left:8px; right:8px; max-width:none; max-height:calc(100% - 85px) }
  .slide.active .content .emblem { display:none }
}

.slide .open-photo { top:auto; bottom:12px; right:12px }
.slide .btn-close { background:#09121dbb; border-radius:50%; --sz:44px; --inset:12px }
.slide:focus-visible .title { opacity:1 }
@media (hover:none) { .content .title { opacity:1; font-size:1.12rem } }
</style>
