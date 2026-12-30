<template>
  <section class="page-auto-contrast space-y-8 page-bottom-gap projects-page">
    <div class="glass-card p-6 md:p-8 hero-grid">
      <div class="space-y-3">
        <div class="season-row">
          <p class="pill-badge text-xs px-3 py-1">{{ copy.hero.pill }}</p>
          <svg v-if="season === 'halloween'" class="moon" width="56" height="48" viewBox="0 0 56 48" aria-hidden="true">
            <path fill="#ffe2a5" d="M29 4a20 20 0 1 0 18 29A21 21 0 0 1 29 4"/>
            <path fill="#decaff" d="m41 4 2 7 6 2-6 2-2 7-2-7-6-2 6-2zm10 16 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>
          </svg>
          <span v-if="season === 'easter'" class="chip" role="status">
            {{ found.size === 3 ? (lang === 'de' ? 'Alle gefunden!' : 'Found them all!') : (lang === 'de' ? 'Ostereier' : 'Easter eggs') }} · {{ found.size }}/3
          </span>
        </div>
        <h1 class="text-white text-3xl font-semibold leading-tight">{{ copy.hero.title }}</h1>
        <p class="text-zinc-200 max-w-2xl">{{ copy.hero.lead }}</p>
        <div class="flex flex-wrap gap-2">
          <span v-for="tag in copy.hero.tags" :key="tag" class="chip">{{ tag }}</span>
        </div>
        <div class="flex gap-3 flex-wrap pt-2">
          <RouterLink :to="links.gallery" class="glass-btn px-4 py-2 rounded-md">{{ copy.hero.ctaGallery }}</RouterLink>
          <RouterLink :to="links.contact" class="glass-btn-secondary px-4 py-2 rounded-md">{{ copy.hero.ctaContact }}</RouterLink>
        </div>
      </div>
      <div class="hero-media" v-if="feature">
        <div class="media-frame">
          <component
            :is="feature.mediaType === 'video' ? 'video' : 'img'"
            v-bind="getMediaProps(feature)"
            class="media-content"
          />
          <div class="media-gradient"></div>
          <div class="media-caption">
            <p class="text-white font-semibold">{{ feature.name }}</p>
            <p class="text-sm text-zinc-200">{{ feature.short }}</p>
            <div class="media-actions" v-if="feature.link || feature.github">
              <a v-if="feature.link" :href="feature.link" target="_blank" rel="noreferrer" class="glass-btn px-3 py-2 rounded-md">Live</a>
              <a v-if="feature.github" :href="feature.github" target="_blank" rel="noreferrer" class="glass-btn-secondary px-3 py-2 rounded-md">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      <article class="spotlight-card p-4 flex flex-col gap-3" @mousemove="setSpotlight">
        <div class="media-frame h-44 demo-art">
          <PipeBundle />
          <div class="media-caption">
            <h2 class="text-white font-semibold">{{ lang === 'de' ? 'Interaktive Bestellprüfung' : 'Interactive order check' }}</h2>
            <p class="text-sm text-zinc-200">{{ lang === 'de' ? 'Bachelorarbeit · Testfall 5' : 'Bachelor’s thesis · Test 5' }}</p>
          </div>
        </div>
        <p class="text-sm text-zinc-200 leading-relaxed">{{ lang === 'de' ? 'Sechs Rohre bestellt, sieben bestätigt. Entdeckst du den Fehler auch dann, wenn das Sprachmodell zweimal null ausgibt?' : 'Six pipes ordered, seven confirmed. Can you spot the mistake when the language model returns two zeros?' }}</p>
        <div class="flex flex-wrap gap-2"><span class="chip">Vue</span><span class="chip">{{ lang === 'de' ? 'Prozessautomatisierung' : 'Process automation' }}</span></div>
        <RouterLink :to="lang === 'de' ? '/bestellpruefung' : '/order-check'" class="glass-btn px-3 py-2 rounded-md self-start mt-auto">{{ lang === 'de' ? 'Selbst ausprobieren' : 'Try it out' }} →</RouterLink>
      </article>
      <article
        v-for="(project,index) in rest"
        :key="project.name"
        class="spotlight-card p-4 flex flex-col gap-3"
        @mousemove="setSpotlight"
        @touchmove="setSpotlight"
      >
        <div class="media-frame h-44">
          <component
            v-if="project.mediaType !== 'icon'"
            :is="project.mediaType === 'video' ? 'video' : 'img'"
            v-bind="getMediaProps(project)"
            class="media-content"
          />
          <div v-else class="media-icon">
            <img :src="iconMap[project.icon]" alt="" />
          </div>
          <div class="media-gradient" v-if="project.mediaType !== 'icon'"></div>
          <div class="media-caption">
            <p class="text-white font-semibold">{{ project.name }}</p>
            <p class="text-sm text-zinc-200">{{ project.short }}</p>
          </div>
        </div>
        <button v-if="season === 'easter' && index % 2 === 0" class="egg" :class="'egg-'+index"
          :aria-label="(lang === 'de' ? 'Osterei bei ' : 'Easter egg near ') + project.name"
          :aria-pressed="found.has(index)" @click="found.add(index)">
          <svg width="26" height="34" viewBox="0 0 26 34" aria-hidden="true">
            <path d="M13 1C6 1 1 15 1 21a12 12 0 0 0 24 0C25 15 20 1 13 1" fill="currentColor"/>
            <path v-if="found.has(index)" d="m7 18 4 4 8-9" stroke="#14364a" fill="none" stroke-width="3"/>
            <path v-else d="m2 16 6 4 5-5 5 5 6-4M5 10q8 4 16 0M3 25q10-4 20 0" stroke="white" fill="none" stroke-width="2.4"/>
          </svg>
        </button>
        <p class="text-sm text-zinc-200 leading-relaxed whitespace-pre-line">{{ project.description }}</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tech in project.technologies"
            :key="tech"
            class="px-2 py-1 rounded-full text-[11px] bg-white/10 border border-white/10 text-zinc-200"
          >
            {{ tech }}
          </span>
        </div>
        <div class="flex gap-2 flex-wrap">
          <a v-if="project.link" :href="project.link" target="_blank" rel="noreferrer" class="glass-btn px-3 py-2 rounded-md">Live</a>
          <a v-if="project.github" :href="project.github" target="_blank" rel="noreferrer" class="glass-btn-secondary px-3 py-2 rounded-md">GitHub</a>
          <button
            v-if="!project.link && !project.github"
            type="button"
            class="glass-btn-secondary px-3 py-2 rounded-md border-dashed"
            @click="requestInfo(project)"
          >
            {{ copy.hero.onRequest }}
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, inject, ref, watch } from 'vue'
import PipeBundle from '../components/PipeBundle.vue'
const season = inject('season')
const found = ref(new Set())
watch(season, () => found.value.clear())
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const lang = computed(() => String(route.name).startsWith('en-') ? 'en' : 'de')

const coverPet = new URL('../assets/Pictures/web/virtual-pet.webp', import.meta.url).href
const coverMetal = new URL('../assets/Pictures/mz24.png', import.meta.url).href
const projectsList = computed(() => lang.value === 'en'
  ? [
      {
        name: 'Virtual Pet',
        link: 'https://virtual-pet-bcky.onrender.com/',
        github: 'https://github.com/Cedric-CJ/virtual-pet',
        technologies: ['Vue','TypeScript','SQL','Docker','REST'],
        short: 'University project',
        description: 'Choose a pet, feed it and play for a high score.',
        mediaType: 'image',
        media: coverPet
      },
      {
        name: 'Metalworking website',
        link: 'https://mz24.net/',
        github: 'https://github.com/Cedric-CJ/MZ24',
        technologies: ['HTML','CSS','JavaScript','Vue'],
        short: 'Relaunch & gallery',
        description: 'I redesigned the site for phones and desktops, added a gallery with a before-and-after slider and updated the privacy and legal notices.',
        mediaType: 'image',
        media: coverMetal
      },
      {
        name: 'Transformation Project (Student Consulting)',
        link: '',
        github: '',
        technologies: ['Consulting', 'Project management', 'Requirements', 'Change management'],
        short: 'University project',
        description: 'We compared options for an IT service provider, documented the requirements and planned the rollout and staff training.',
        mediaType: 'icon',
        icon: 'transformation'
      },
      {
        name: 'Robotic process automation (BitGames)',
        link: '',
        github: '',
        technologies: ['RPA', 'Process design', 'Automation', 'Canvas'],
        short: 'University project',
        description: 'For BitGames we designed bot tasks to handle support emails, check web forms and transfer data to Excel.',
        mediaType: 'icon',
        icon: 'rpa'
      },
      {
        name: 'Man-in-the-middle attack in a security lab',
        link: '',
        github: '',
        technologies: ['Networking', 'Security', 'Analysis'],
        short: 'University project',
        description: 'We analysed network traffic in a lab and documented the risks and possible safeguards in reports and a poster.',
        mediaType: 'icon',
        icon: 'mitm'
      },
      {
        name: 'Spam filter (Kaggle dataset)',
        link: '',
        github: '',
        technologies: ['Data preparation', 'Classification', 'Email security'],
        short: 'University project',
        description: 'I used a Kaggle dataset to investigate how to recognise spam and phishing emails and built a prototype filter.',
        mediaType: 'icon',
        icon: 'spam'
      }
    ]
  : [
      {
        name: 'Virtuelles Haustier',
        link: 'https://virtual-pet-bcky.onrender.com/',
        github: 'https://github.com/Cedric-CJ/virtual-pet',
        technologies: ['Vue','TypeScript','SQL','Docker','REST'],
        short: 'Studienprojekt',
        description: 'Mit deinem Konto kannst du eines von zwei Haustieren versorgen und beim Spielen Punkte sammeln.',
        mediaType: 'image',
        media: coverPet
      },
      {
        name: 'Website eines Metallbaumeisters',
        link: 'https://mz24.net/',
        github: 'https://github.com/Cedric-CJ/MZ24',
        technologies: ['HTML','CSS','JavaScript','Vue'],
        short: 'Relaunch & Galerie',
        description: 'Ich habe die Website für Smartphones und große Bildschirme überarbeitet. In der Galerie kannst du Vorher-nachher-Bilder vergleichen. Auch das Impressum und die Datenschutzerklärung habe ich aktualisiert.',
        mediaType: 'image',
        media: coverMetal
      },
      {
        name: 'Transformationsprojekt (Student Consulting)',
        link: '',
        github: '',
        technologies: ['Consulting', 'Projektmanagement', 'Anforderungen', 'Change'],
        short: 'Studienprojekt',
        description: 'Für einen IT-Dienstleister haben wir den Markt untersucht und die Optionen mit einer Nutzwertanalyse verglichen. Darauf aufbauend haben wir das Pflichtenheft erstellt und die Einführung und Schulungen geplant.',
        mediaType: 'icon',
        icon: 'transformation'
      },
      {
        name: 'Automatisierung mit RPA (BitGames)',
        link: '',
        github: '',
        technologies: ['RPA', 'Prozessdesign', 'Automation', 'Canvas'],
        short: 'Studienprojekt',
        description: 'Für BitGames haben wir beschrieben, wie ein Bot Anfragen aus dem Postfach bearbeitet, Angaben aus Webformularen prüft und die Daten in Excel übernimmt.',
        mediaType: 'icon',
        icon: 'rpa'
      },
      {
        name: 'Man-in-the-Middle-Angriff im Sicherheitslabor',
        link: '',
        github: '',
        technologies: ['Netzwerk', 'Security', 'Analyse'],
        short: 'Studienprojekt',
        description: 'Im Labor haben wir den Netzwerkverkehr untersucht und die Risiken und Schutzmaßnahmen in Berichten und auf einem Poster dargestellt.',
        mediaType: 'icon',
        icon: 'mitm'
      },
      {
        name: 'Spamfilter (Kaggle-Datensatz)',
        link: '',
        github: '',
        technologies: ['Datenaufbereitung', 'Klassifikation', 'E-Mail-Sicherheit'],
        short: 'Studienprojekt',
        description: 'Mit einem Datensatz von Kaggle habe ich Merkmale von Spam und Phishing-Mails untersucht und einen ersten Filter entwickelt.',
        mediaType: 'icon',
        icon: 'spam'
      }
    ]
)

const feature = computed(() => projectsList.value[0])
const rest = computed(() => projectsList.value.slice(1))

const links = computed(() => lang.value === 'en'
  ? { gallery: '/gallery', contact: '/contact' }
  : { gallery: '/galerie', contact: '/kontakt' }
)

const copy = computed(() => lang.value === 'en'
  ? {
      hero: {
        pill: 'Projects',
        title: 'Projects and case studies',
        lead: 'How can n8n check an order? How could a bot handle support requests? Explore these university projects and the websites I’ve built.',
        tags: ['Process automation', 'RPA', 'Web development'],
        ctaGallery: 'Open gallery',
        ctaContact: 'Discuss a project',
        onRequest: 'Ask about this project',
      }
    }
  : {
      hero: {
        pill: 'Projekte',
        title: 'Projekte und Fallstudien',
        lead: 'Wie lassen sich Bestellungen mit n8n prüfen oder Supportanfragen mit einem Bot bearbeiten? Hier zeige ich meine Studienprojekte und Websites.',
        tags: ['Prozessautomatisierung', 'RPA', 'Webentwicklung'],
        ctaGallery: 'Galerie öffnen',
        ctaContact: 'Projekt besprechen',
        onRequest: 'Zum Projekt nachfragen',
      }
    }
)

function getMediaProps(item){
  if (item.mediaType === 'video') {
    return { controls: true, src: item.media }
  }
  return { src: item.media, alt: item.name }
}

import spamIcon from '@/assets/icons/spam.png'
import rpaIcon from '@/assets/icons/rpa.png'
import mitmIcon from '@/assets/icons/mitm.png'
import transformationIcon from '@/assets/icons/transformation.png'
const iconMap = {
  spam: spamIcon,
  rpa: rpaIcon,
  mitm: mitmIcon,
  transformation: transformationIcon
}

function setSpotlight(e){
  const el = e.currentTarget
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = (e.touches?.[0] ?? e).clientX - rect.left
  const y = (e.touches?.[0] ?? e).clientY - rect.top
  el.style.setProperty('--x', `${x}px`)
  el.style.setProperty('--y', `${y}px`)
}

function requestInfo(project){
  const subj = lang.value === 'en'
    ? `Request: ${project.name}`
    : `Anfrage: ${project.name}`
  const body = lang.value === 'en'
    ? `Hi Cedric,\n\nI'm interested in your university project "${project.name}". Please send me more details and, if possible, additional material. Thanks!`
    : `Hi Cedric,\n\nich interessiere mich für dein Studienprojekt „${project.name}“. Schick mir bitte weitere Infos und gerne zusätzliches Material. Danke!`
  const source = `project:${project.name}`
  try {
    window.dispatchEvent(new CustomEvent('open_contact_overlay', { detail: { subject: subj, message: body, source } }))
  } catch (e) {
    window.dispatchEvent(new Event('open_contact_overlay'))
  }
}
</script>

<style scoped>
.hero-grid{
  display:grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 20px;
}
.projects-page .glass-card,
.projects-page .spotlight-card{
  background: linear-gradient(150deg, rgba(10,16,26,.9), rgba(14,30,44,.85));
  border:1px solid rgba(255,255,255,.1);
  box-shadow: 0 18px 55px rgba(0,0,0,.32);
}
.hero-media{
  display:flex;
  justify-content:flex-end;
}
.media-frame{
  position:relative;
  width:100%;
  max-width: 420px;
  border-radius: 18px;
  overflow:hidden;
  background: linear-gradient(150deg, rgba(10,16,26,.88), rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .18));
  border:1px solid rgba(255,255,255,.12);
  box-shadow: 0 16px 50px rgba(0,0,0,.28);
}
.media-content{
  width:100%;
  height:100%;
  object-fit: cover;
  display:block;
}
.media-gradient{
  position:absolute;
  inset:0;
  background: linear-gradient(180deg, transparent, rgba(0,0,0,.6));
  pointer-events:none;
}
.media-actions{
  display:flex;
  gap:8px;
  flex-wrap:wrap;
}
.media-icon{
  position:absolute;
  inset:0;
  display:flex;
  align-items:center;
  justify-content:center;
  color: var(--accent-raw, var(--accent-default, #f0c33c));
  background: rgba(0,0,0,.12);
}
.media-icon img{
  width: clamp(38px, 12vw, 64px);
  height: clamp(38px, 12vw, 64px);
  object-fit: contain;
  filter: drop-shadow(0 0 10px rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .7));
}
.media-caption{
  position:absolute;
  bottom:10px;
  left:12px;
  right:12px;
  display:flex;
  flex-direction:column;
  gap:6px;
}
.chip{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(255,255,255,.08);
  border:1px solid rgba(255,255,255,.14);
  color:#e6f6f7;
  font-size: 12px;
}
.media-thumb{
  aspect-ratio: 4 / 3;
}
.season-row { display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap }
.moon { filter:drop-shadow(0 0 10px #ffc14b55) }
.demo-art { background:radial-gradient(ellipse at 60% 20%,rgba(var(--accent-rgb),.22),transparent 80%),#0a1a2a }
.demo-art svg { width:145px; margin:10px auto 0; filter:drop-shadow(0 7px 8px #0006) }
.spotlight-card .egg { position:absolute; top:1.2rem; right:1.2rem; width:46px; height:46px; display:grid; place-items:center; color:#cc92f8; transform:rotate(21deg); filter:drop-shadow(0 3px 4px #17243888) }
.egg.egg-2 { left:1.2rem; top:3rem; color:#ffa950; transform:rotate(-18deg) }
.egg.egg-4 { top:4rem; color:#fa84b4 }
.egg[aria-pressed=true] { color:#80edb9; transform:none }
.egg:is(:hover,:focus-visible) { outline:2px dashed white; border-radius:50% }
@media (prefers-reduced-motion:no-preference) { .egg { transition:transform .25s } }
</style>
