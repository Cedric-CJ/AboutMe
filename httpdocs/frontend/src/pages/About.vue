<template>
  <section class="page-bottom-gap">
    <h1 class="text-white text-2xl font-semibold">
      {{ lang === 'en' ? "Hi, I'm" : 'Hi, ich bin' }} <span class="sr-only">Cedric Arnhold</span><span aria-hidden="true" ref="twRef" class="typewriter-text"></span>
    </h1>
    <div class="mt-6 grid md:grid-cols-3 gap-6">
      <div class="glass-card md:col-span-2 p-6 text-center">
        <div class="text-zinc-300 space-y-4 max-w-none">
          <template v-if="lang === 'de'">
            <p class="text-left">
              Ich heiße Cedric Arnhold, bin {{ age }} Jahre alt und arbeite als Fachinformatiker für Systemintegration an der Biobank Tübingen. Im Oktober 2026 habe ich mein Studium der Wirtschaftsinformatik an der HTW Berlin mit dem Bachelor of Science abgeschlossen. Während des Studiums war ich bei <a href="https://netz23.de" target="_blank" rel="noopener" class="accent-link">netz23</a> im Security Consulting tätig.
            </p>
            <p class="text-left">
              Wenn jemand dieselben Daten zweimal eintippen muss, möchte ich wissen, woran das liegt. Für meine Bachelorarbeit habe ich mir angeschaut, wie ein Metallbaubetrieb Material bestellt. Mit n8n habe ich einen Prototyp gebaut, der Angebote vergleicht und fehlende Angaben meldet.
            </p>
            <p class="text-left">
              Zu Hause betreibe ich mein Fotoarchiv auf einem Raspberry Pi. Ich betreue auch die Websites <a href="https://mz24.net/" target="_blank" rel="noopener" class="accent-link">meines Vaters</a> und <a href="https://buntpapieratelier.de/" target="_blank" rel="noopener" class="accent-link">meiner Freundin</a>. Über meine Projekte schreibe ich im <RouterLink to="/blog" class="accent-link">Blog</RouterLink>.
            </p>
          </template>
          <template v-else>
            <p class="text-left">
              I’m Cedric Arnhold. I’m {{ age }} and I work in IT systems integration at Biobank Tübingen. I graduated from HTW Berlin with a Bachelor of Science in Business Informatics in October 2026. During my studies I worked in security consulting at <a href="https://netz23.de" target="_blank" rel="noopener" class="accent-link">netz23</a>.
            </p>
            <p class="text-left">
              I like finding out why people have to enter the same information twice. For my thesis, I followed a metalworking business through the process of ordering materials. I built a prototype in n8n that compares quotes and flags missing information for someone to review.
            </p>
            <p class="text-left">
              At home I run a photo library on a Raspberry Pi. I also look after the websites of <a href="https://mz24.net/" target="_blank" rel="noopener" class="accent-link">my father</a> and <a href="https://buntpapieratelier.de/" target="_blank" rel="noopener" class="accent-link">my partner</a>. I write about these projects on my <RouterLink to="/blog/eng" class="accent-link">blog</RouterLink>.
            </p>
          </template>
        </div>
      </div>
      <div class="glass-card p-6 flex items-center justify-center">
        <img src="@/assets/Pictures/web/me.webp" alt="Cedric Arnhold" class="about-me" />
      </div>
    </div>

    <!-- Skills Cloud -->
    <div class="skills-cloud glass-card mt-8 p-4 relative overflow-hidden">
      <h2 class="text-white font-medium mb-3">{{ lang === 'en' ? 'My skills' : 'Meine Fähigkeiten' }}</h2>
      <div class="skill-field" ref="skillField">
        <span v-for="skill in skills" :key="skill.name" class="skill" :style="skill.style">{{ skill.name }}</span>
      </div>
    </div>

    <!-- Timeline -->
    <div class="timeline mt-12">
      <h2 class="text-white font-medium mb-4">{{ lang === 'en' ? 'My CV' : 'Mein Lebenslauf' }}</h2>
      <ul>
        <li v-for="(ev, index) in events" :key="index">
          <div>
            <time class="text-white font-medium">{{ ev.year }}: {{ ev.title }}</time>
            <p class="text-zinc-300">{{ ev.description }}</p>
            <div v-if="ev.tags?.length" class="mt-2 flex flex-wrap gap-2">
              <span v-for="(t,i) in ev.tags" :key="i" class="px-2 py-0.5 rounded-md text-xs bg-white/10 border border-white/15 text-zinc-200">
                {{ t }}
              </span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
<script setup>
import { inject, ref, onMounted, onUnmounted, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { scatterSkills } from '../skillCloud.js'

const age = inject('age')

const skillNames = ['n8n','BPMN','RPA','JavaScript','Vue','Python','HTML','Web Development','CSS','SQL','React','Java','Spring Boot','Docker','PostgreSQL','Oracle','Flutter','Render','Dart','TypeScript']

// Each word floats in its own part of the cloud. Generate the paths only once per visit.
const slots = skillNames.map((_, i) => i)
const columns = 4
const drift = () => Math.random() * 2 - 1
const skills = skillNames.map(name => {
  const [slot] = slots.splice(Math.floor(Math.random() * slots.length), 1)
  const rows = Math.ceil(skillNames.length / columns)
  return {
    name,
    style: {
      '--x': (slot % columns + .5 + drift() * .16) / columns * 100 + '%',
      '--y': (Math.floor(slot / columns) + .5 + drift() * .18) / rows * 100 + '%',
      '--dx': drift(),
      '--dy': drift(),
      '--scale': 2 + Math.random() * 2,
      animationDuration: 5 + Math.random() * 12 + 's',
      animationDelay: Math.random() * 5 + 's',
      color: Math.random() > .5 ? 'var(--accent-label, var(--accent-raw))' : '#e5e7eb'
    }
  }
})

const skillField = ref(null)
let sizeObserver
onMounted(() => {
  const field = skillField.value
  let mobileWidth = 0
  sizeObserver = new ResizeObserver(() => {
    if (!field.clientWidth) return
    if (getComputedStyle(field).getPropertyValue('--scatter').trim() === '1') {
      if (mobileWidth === field.clientWidth) return
      mobileWidth = field.clientWidth
      const words = Array.from(field.children)
      const sizes = words.map(word => ({ width: word.offsetWidth, height: word.offsetHeight }))
      const { boxes, height } = scatterSkills(sizes, mobileWidth)
      field.style.setProperty('--mobile-height', height + 'px')
      words.forEach((word, i) => {
        word.style.setProperty('--mobile-x', boxes[i].x + 'px')
        word.style.setProperty('--mobile-y', boxes[i].y + 'px')
        word.style.setProperty('--limit', boxes[i].scale)
      })
      return
    }
    mobileWidth = 0
    const width = field.clientWidth / columns
    const height = field.clientHeight / Math.ceil(skills.length / columns)
    for (const word of field.children) {
      const limit = Math.min(width * .94 / word.offsetWidth, height * 1.15 / word.offsetHeight)
      word.style.setProperty('--limit', Math.max(1, limit))
    }
  })
  sizeObserver.observe(field)
})
onUnmounted(() => sizeObserver?.disconnect())

const route = useRoute()
const lang = computed(() => String(route.name).startsWith('en-') ? 'en' : 'de')

const eventsDe = [
  {
    year: 'Seit 15. Januar 2026',
    title: 'Biobank Tübingen',
    description: 'Ich arbeite als Fachinformatiker für Systemintegration an der Biobank Tübingen.',
    tags: ['Systemintegration']
  },
  {
    year: 'Oktober 2026',
    title: 'Bachelor of Science in Wirtschaftsinformatik',
    description: 'Ich habe mein Studium an der HTW Berlin abgeschlossen. Für meine Bachelorarbeit habe ich die Materialbeschaffung in einem kleinen Metallbaubetrieb untersucht und mit n8n teilweise automatisiert.',
    tags: ['Datenanalyse', 'Systemarchitektur', 'Software Engineering', 'Projektarbeit']
  },
  {
    year: '2025 bis Oktober 2026',
    title: 'Werkstudent im Security Consulting bei netz23',
    description: 'Ich habe Zugriffsrechte in SolarWinds ARM verwaltet, Berichte aus Nessus ausgewertet und die Ergebnisse in Redmine dokumentiert.',
    tags: ['SolarWinds ARM', 'Nessus', 'Redmine', 'Thunderbird', 'Office']
  },
  {
    year: 2024,
    title: 'Praktikum beim BMDV, Abteilung Z33',
    description: 'Von Dezember 2024 bis März 2025 habe ich dreieinhalb Monate lang beim Betrieb von Servern und der IT-Infrastruktur mitgearbeitet.',
    tags: ['Windows Server', 'Active Directory', 'Netzwerk & Monitoring', 'Scripting', 'Dokumentation', 'Ticketsystem']
  },
  {
    year: 2022,
    title: 'Werkstudent bei Kaufland',
    description: 'Von Juni 2022 bis August 2024 habe ich Kunden betreut und an der Verbesserung von Abläufen mitgearbeitet.',
    tags: ['Prozessoptimierung', 'Kundenservice', 'Teamarbeit', 'Zuverlässigkeit']
  },
  {
    year: 2022,
    title: 'Abitur an der Ernst-Haeckel-Schule',
    description: 'Ich habe mein Abitur mit den Schwerpunkten Mathematik und Geschichte und der Note 2,8 abgeschlossen.',
    tags: ['Mathematik', 'Analytisches Denken', 'Präsentation', 'Zeitmanagement']
  },
  {
    year: 2018,
    title: 'Praktikum beim Finanzamt Marzahn-Hellersdorf',
    description: 'Während des Praktikums habe ich die Büroarbeit und die Verhandlungsführung im Finanzamt kennengelernt.',
    tags: ['Aktenbearbeitung', 'Büroorganisation', 'Kommunikation', 'Sorgfalt']
  },
  {
    year: 2016,
    title: 'Praktika bei Dr. Albrecht & Plogmaker',
    description: 'In fünf freiwilligen Praktika habe ich erlebt, wie die Steuerberatung ihre Mandanten betreut.',
    tags: ['Buchhaltung', 'Belegprüfung', 'DATEV-Einblicke', 'Mandantenkommunikation']
  }
]
const eventsEn = [
  {
    year: 'Since 15 January 2026',
    title: 'Biobank Tübingen',
    description: 'I work as an IT specialist in systems integration at Biobank Tübingen.',
    tags: ['Systems integration']
  },
  {
    year: 'October 2026',
    title: 'Bachelor of Science in Business Informatics',
    description: 'I graduated from HTW Berlin. For my thesis I analysed how a small metalworking business buys materials and automated parts of the process with n8n.',
    tags: ['Data Analysis', 'Systems Architecture', 'Software Engineering', 'Project Work']
  },
  {
    year: '2025 to October 2026',
    title: 'Working student in security consulting at netz23',
    description: 'I managed access rights in SolarWinds ARM, reviewed Nessus reports and documented my findings in Redmine.',
    tags: ['SolarWinds ARM', 'Nessus', 'Redmine', 'Thunderbird', 'Office']
  },
  {
    year: 2024,
    title: 'Mandatory Internship – BMDV (Dept. Z33)',
    description: 'From December 2024 to March 2025, I helped maintain servers and IT infrastructure.',
    tags: ['Windows Server', 'Active Directory', 'Networking & Monitoring', 'Scripting', 'Documentation', 'Ticketing']
  },
  {
    year: 2022,
    title: 'Working Student at Kaufland',
    description: 'From June 2022 to August 2024, I worked in customer service and helped improve day-to-day processes.',
    tags: ['Process Optimisation', 'Customer Service', 'Teamwork', 'Reliability']
  },
  {
    year: 2022,
    title: 'Abitur at Ernst-Haeckel-Schule, Berlin',
    description: 'I focused on maths and history and graduated with a final grade of 2.8.',
    tags: ['Mathematics', 'Analytical Thinking', 'Presentation', 'Time Management']
  },
  {
    year: 2018,
    title: 'Internship – Tax Office Marzahn‑Hellersdorf',
    description: 'Experience in office routines and negotiations.',
    tags: ['Record Handling', 'Office Organisation', 'Communication', 'Accuracy']
  },
  {
    year: 2016,
    title: 'Internships – Dr. Albrecht & Plogmaker GbR',
    description: 'Five voluntary internships providing insights into tax consulting.',
    tags: ['Bookkeeping', 'Voucher Auditing', 'DATEV Basics', 'Client Communication']
  }
]
const events = computed(() => lang.value === 'en' ? eventsEn : eventsDe)

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    twRef.value.textContent = 'Cedric Arnhold'
    return
  }
  const words = computed(() => lang.value === 'en'
    ? ['DEVELOPER', 'DESIGNER', 'TECH-FREAK']
    : ['ENTWICKLER', 'DESIGNER', 'TECH-FREAK'])
  const speed = 100
  const pauseAfterWord = 1000
  const eraseSpeed = 50
  const pauseBeforeType = 500
  let textIndex = 0
  let charIndex = 0
  let timerId = null

  function typeWriter(){
    const el = twRef.value
    if (!el) return
    if (charIndex < words.value[textIndex].length){
      el.textContent += words.value[textIndex].charAt(charIndex)
      charIndex++
      timerId = setTimeout(typeWriter, speed)
    } else {
      timerId = setTimeout(eraseText, pauseAfterWord)
    }
  }
  function eraseText(){
    const el = twRef.value
    if (!el) return
    if (el.textContent.length > 0){
      el.textContent = el.textContent.slice(0,-1)
      timerId = setTimeout(eraseText, eraseSpeed)
    } else {
      textIndex = (textIndex + 1) % words.value.length
      charIndex = 0
      timerId = setTimeout(typeWriter, pauseBeforeType)
    }
  }
  // Helper: erase any existing content (e.g., 'Cedric') using the same erase animation,
  // then begin the regular typewriter cycle without advancing the word index prematurely.
  function eraseExistingThenType(){
    const el = twRef.value
    if (!el) return
    if (el.textContent.length > 0){
      el.textContent = el.textContent.slice(0,-1)
      timerId = setTimeout(eraseExistingThenType, eraseSpeed)
    } else {
      charIndex = 0
      timerId = setTimeout(typeWriter, pauseBeforeType)
    }
  }
  // Show 'Cedric' for 3 seconds, then erase smoothly and start typing rotating words
  if (twRef.value) twRef.value.textContent = 'Cedric'
  timerId = setTimeout(eraseExistingThenType, 3000)

  // Timeline old behavior: reveal once, offset left/right
  const targets = document.querySelectorAll('.timeline ul li')
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting){
        e.target.classList.add('in-view')
        obs.unobserve(e.target)
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' })
  targets.forEach(t => io.observe(t))
  onUnmounted(() => { io.disconnect(); if (timerId) clearTimeout(timerId) })
})

// ref for typewriter span
const twRef = ref(null)
</script>
<style scoped>
.skill-field { position:relative; height:40vh; min-height:270px; --range:min(2.5vw, 25px); --rise:min(1.8vh, 12px) }
.skill {
  position:absolute;
  left:var(--x);
  top:var(--y);
  font-weight:700;
  white-space:nowrap;
  transform:translate(-50%,-50%);
  opacity:0;
  animation:float ease-in-out infinite;
}
@keyframes float {
  0% { transform:translate3d(-50%,-50%,0) scale(min(var(--scale), var(--limit, 1))); opacity:0 }
  10% { opacity:1 }
  25% { transform:translate3d(calc(-50% + var(--dx) * var(--range)),calc(-50% + var(--dy) * var(--rise)),0) }
  50% { transform:translate3d(calc(-50% - var(--dy) * var(--range)),calc(-50% - var(--dx) * var(--rise)),0) }
  75% { transform:translate3d(calc(-50% - var(--dx) * var(--range)),calc(-50% + var(--dy) * min(1vh, 8px, var(--rise))),0) }
  100% { transform:translate3d(-50%,-50%,0); opacity:0 }
}
@media (max-width: 860px) {
  .skill-field { --scatter:1; height:var(--mobile-height, 400px); --range:4px; --rise:4px }
  .skill {
    left:var(--mobile-x);
    top:var(--mobile-y);
    width:max-content;
    max-width:calc(100% - 12px);
    white-space:normal;
    overflow-wrap:anywhere;
    text-align:center;
    line-height:1.15;
    font-size:clamp(.75rem, 3.8vw, 1rem);
  }
}
@media (prefers-reduced-motion: reduce) {
  .skill { animation:none; opacity:1 }
}
.about-me{ height:auto; border-radius: 9999px; border:1px solid rgba(255,255,255,.2) }

/* Requested .text-2xl adjustments + mobile centering */
h1.text-2xl { font-size: 1.5rem; line-height: 2rem; padding-top: 2rem; }
@media (max-width: 640px){ h1.text-2xl { text-align: center; } }

/* Accent-highlighted inline links (readable and on-brand) */
.accent-link{ text-decoration:underline; text-underline-offset:.15em; color: var(--accent-label, var(--accent-raw)); }

/* OLD TIMELINE BEHAVIOR, adapted */
.timeline ul { margin:0; padding:0 }
.timeline ul li { list-style-type:none; position:relative; width:6px; margin:0 auto; padding-top:50px; background: rgba(255,255,255,.18); z-index:0 }
.timeline ul li::after { content:""; position:absolute; left:50%; bottom:0; transform: translateX(-50%); width:30px; height:30px; border-radius:50%; background: rgba(255,255,255,.28); z-index:1; transition: background 2s ease-in-out; box-shadow: 0 0 0 1px rgba(255,255,255,.15) }
.timeline ul li > div{ position:relative; width:400px; min-height:100px; padding:15px; background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.12); border-radius:10px; box-sizing:border-box; margin:0 auto; left:0; display:flex; flex-direction:column; justify-content:center; align-items:center; visibility:hidden; opacity:0; transition: all 1s ease-in-out }
.timeline ul li > div::before{ content:""; position:absolute; bottom:7px; width:0; height:0; border-style:solid }
.timeline ul li:nth-child(odd) > div{ left:60px; transform: translate3d(200px,0,0) }
.timeline ul li:nth-child(odd) > div::before{ left:-15px; border-width:8px 16px 8px 0; border-color: transparent rgba(255,255,255,.08) transparent transparent }
.timeline ul li:nth-child(even) > div{ left:-465px; transform: translate3d(-200px,0,0) }
.timeline ul li:nth-child(even) > div::before{ right:-15px; border-width:8px 0 8px 16px; border-color: transparent transparent transparent rgba(255,255,255,.08) }
.timeline ul li.in-view > div{ transform:none; visibility:visible; opacity:1 }

@media (max-width: 990px){
  .timeline ul li > div{ width:250px }
  .timeline ul li:nth-child(even) > div{ left:-320px }
}
@media (max-width: 720px){
  /* Mobile: left line via ::before, full-width li, single column cards */
  .timeline{ margin-left:0; padding-left:0; z-index:0; overflow-x: hidden }
  .timeline ul{ position: relative }
  .timeline ul li{ position: relative; width: 100%; margin: 0; padding-left: 40px; background: transparent; right:auto; left:auto }
  .timeline ul li::before{ content:""; position:absolute; left:12px; top:0; bottom:0; width:4px; background: rgba(255,255,255,.18); border-radius:2px; z-index:0 }
  .timeline ul li::after{ left:12px; transform: translateX(-50%); width:16px; height:16px; background: rgba(255,255,255,.30); z-index:2; box-shadow: 0 0 0 1px rgba(255,255,255,.22) }
  .timeline ul li > div{
    position: relative;
    margin-left: 0;
    left: 0;
    width: 100%;
    max-width: 100%;
    padding:10px;
    transform: translate3d(40px, 0, 0); /* subtle slide-in from right on mobile */
    visibility:visible;
    opacity:1;
    box-sizing: border-box;
    white-space: normal;
    word-break: break-word;
  }
  /* Arrow pointer like original (pointing to the left line, slight gap to dot) */
  .timeline ul li > div::before{
    content: "";
    position: absolute;
    bottom: 0px; /* align with dot position */
    left: -15px; /* arrow tip directly at card edge */
    width: 0; height: 0;
    border-style: solid;
    border-width: 8px 15px 8px 0; /* width tuned so tip stops before the dot */
    border-color: transparent rgba(255,255,255,.08) transparent transparent;
  }
  .timeline ul li:nth-child(n) > div{ left:0; transform:translate3d(40px,0,0); visibility:hidden; opacity:0 }
  .timeline ul li.in-view > div { transform:none; visibility:visible; opacity:1 }
  /* Force both odd/even to use left-pointing arrow on mobile */
  .timeline ul li:nth-child(even) > div::before{
    bottom: 0px;
    left: -15px;
    right: auto;
    border-width: 8px 15px 8px 0;
    border-color: transparent rgba(255,255,255,.08) transparent transparent;
  }
}
@media (prefers-reduced-motion: reduce) {
  .timeline ul li:nth-child(n) > div { visibility:visible; opacity:1; transform:none }
}
</style>
