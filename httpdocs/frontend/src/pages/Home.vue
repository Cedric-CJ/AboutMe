<template>
  <section class="home-page page-bottom-gap">
    <div class="hero-banner">
      <div class="hero-top">
        <BrandLogo class="brand-logo" />
      </div>

      <div class="hero-copy text-center">
        <h1 class="headline">
          <span>{{ heroLines[0] }}</span>
          <span>{{ heroLines[1] }}</span>
          <span class="accent">{{ heroLines[2] }}</span>
        </h1>
        <p class="subtitle">
          {{ heroSub }}
        </p>
        <div class="hero-actions">
          <button class="cta ghost" type="button" @click="goToProjects">{{ ctaSecondary }}<SeasonMark /></button>
          <RouterLink :to="lang === 'de' ? '/kontakt' : '/contact'" class="cta primary">{{ lang==='en' ? 'Discuss a process' : 'Ablauf besprechen' }}</RouterLink>
          <button class="cta ghost" @click="openPrivacy">
            {{ lang==='en' ? 'Privacy guide' : 'Datenschutzleitfaden' }}
          </button>
        </div>
      </div>

      <div ref="trustContainer" class="trust-group">
        <div class="trust-cards">
          <button v-for="badge in trustBadges" :key="badge.title" class="trust-card" type="button"
            :aria-expanded="activeTrust === badge.title" aria-controls="trust-detail" @click="toggleTrust(badge.title)">
            <span class="icon-badge" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <g v-if="badge.icon === 'cookie'"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"></path><path d="M8.5 8.5v.01"></path><path d="M16 15.5v.01"></path><path d="M12 12v.01"></path><path d="M11 17v.01"></path><path d="M7 14v.01"></path></g>
                <g v-else-if="badge.icon === 'shield'"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></g>
                <g v-else-if="badge.icon === 'github'"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></g>
              </svg>
            </span>
            <span class="card-text">
              <strong>{{ badge.title }}</strong>
              <span>{{ badge.desc }}</span>
            </span>
            <svg class="disclosure" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        <p v-show="trustDetail" id="trust-detail" aria-live="polite">{{ trustDetail }}</p>
      </div>

      <button class="scroll-indicator" :aria-label="lang === 'de' ? 'Zu Aktuelles' : 'Go to updates'" @click="goToUpdates">
        <div class="mouse"><div class="wheel"></div></div>
        <span class="swipe-dot"></span>
      </button>
    </div>

    <section ref="updatesSection" id="aktuelles" class="updates">
      <div class="projects-header">
        <h2>{{ lang === 'de' ? 'Aktuelles' : 'Updates' }}</h2>
        <RouterLink :to="blogPath">{{ lang === 'de' ? 'Alle Beiträge' : 'All posts' }} →</RouterLink>
      </div>
      <blockquote class="thesis-quote" v-if="lang === 'de'">
        „Wirtschaftlich wirksame Entscheidungen bleiben an menschliche Freigaben gebunden.“
        <cite><a :href="thesis" target="_blank" rel="noopener noreferrer">Aus meiner Bachelorarbeit, Kapitel 8.1, Seite 54 ↗</a></cite>
      </blockquote>
      <RouterLink class="cta ghost small mb-4" :to="lang === 'de' ? '/bestellpruefung' : '/order-check'">
        {{ lang === 'de' ? 'Bestellprüfung selbst ausprobieren' : 'Try the order check' }} →
      </RouterLink>
      <div class="grid md:grid-cols-2 gap-4">
        <RouterLink v-for="post in updates[lang]" :key="post.id" class="update-card spotlight-card"
          :to="{ path: blogPath, hash: '#' + post.id }">
          <span>{{ post.topic }}</span>
          <h3>{{ post.title }}</h3>
          <p>{{ post.summary }}</p>
          <strong>{{ lang === 'de' ? 'Weiterlesen' : 'Read more' }} →</strong>
        </RouterLink>
      </div>
    </section>

      <section class="projects-section" ref="projectsSection">
        <div class="projects-header">
          <div>
            <h2>{{ lang==='en' ? 'Example projects' : 'Beispielprojekte' }}</h2>
          </div>
          <RouterLink :to="lang === 'en' ? '/projects' : '/projekte'" class="cta ghost small">
            {{ lang==='en' ? 'Show all projects' : 'Alle Projekte' }}
          </RouterLink>
        </div>
        <div class="projects-grid">
          <article v-for="project in projectsPreview" :key="project.title" class="project-card spotlight-card">
            <img class="project-image" :src="project.image" alt="" loading="lazy" decoding="async">
            <div class="project-content">
              <p class="project-kicker">{{ project.subtitle }}</p>
              <h3>{{ project.title }}</h3>
              <p class="project-desc">{{ project.desc }}</p>
              <ul class="project-tags">
                <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
              </ul>
              <div class="project-actions">
                <a :href="project.link" target="_blank" rel="noreferrer" class="project-btn primary">
                  {{ lang==='en' ? 'Live' : 'Live' }}
                </a>
                <a :href="project.github" target="_blank" rel="noreferrer" class="project-btn ghost">
                  GitHub
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>



      <div class="contact-cta">
        <div class="contact-card">
          <h3>{{ lang==='en' ? 'Where do you enter the same information twice?' : 'Welche Angaben tippt ihr zweimal ein?' }}</h3>
          <p>{{ lang==='en'
            ? "Describe a typical order without including any customer data. I can help you identify the first step worth testing. Implementation and day-to-day operations stay with your team or IT provider."
            : 'Beschreib mir einen typischen Auftrag, gern ohne Kundendaten. Wir schauen uns an, welche Schritte sich für einen ersten Test eignen. Die Umsetzung und den Betrieb übernehmt ihr mit eurer IT oder einem Dienstleister.' }}</p>
          <RouterLink :to="lang === 'de' ? '/kontakt' : '/contact'" class="cta primary">
            {{ lang==='en' ? 'Get in touch now' : 'Jetzt Kontakt aufnehmen' }}<SeasonMark />
          </RouterLink>
        </div>
      </div>


    <transition name="fade">
      <div
        v-if="showPrivacy"
        class="privacy-overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="privacyIntro.kicker"
      >
        <div class="privacy-backdrop" @click="closePrivacy"></div>
        <div class="privacy-modal glass-card" @click.stop ref="privacyModalRef">
          <header class="privacy-header">
            <div class="privacy-heading">
              <div class="privacy-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                  <path d="M9.1 12.83 11 14l4-4"></path>
                </svg>
              </div>
              <div class="privacy-heading-text">
                <p class="pill-badge text-xs px-3 py-1">{{ privacyIntro.kicker }}</p>
                <h3 class="privacy-title">{{ privacyIntro.title }}</h3>
                <p class="privacy-lead">{{ privacyIntro.lead }}</p>
              </div>
            </div>
          </header>

          <div class="privacy-body" role="list">
            <div
              v-for="section in privacySections"
              :key="section.id"
              :class="['accordion-item', { 'accordion-hidden-mobile': openPrivacySection && openPrivacySection !== section.id }]"
              role="listitem"
              :data-section-id="section.id"
            >
              <button
                class="accordion-trigger"
                type="button"
                @click="toggleAccordion(section.id)"
                :aria-expanded="isSectionOpen(section.id)"
              >
                <div class="accordion-left">
                  <span class="section-icon" aria-hidden="true">
                    <svg v-if="section.id === 'principles'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                    </svg>
                    <svg v-else-if="section.id === 'gdpr'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M8 12h8"></path>
                      <path d="M12 8v8"></path>
                    </svg>
                    <svg v-else-if="section.id === 'security'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="11" width="18" height="10" rx="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      <circle cx="12" cy="16" r="1"></circle>
                    </svg>
                    <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 12h6"></path>
                      <path d="M12 16h6"></path>
                      <path d="M12 8h6"></path>
                      <path d="M8 12h.01"></path>
                      <path d="M8 16h.01"></path>
                      <path d="M8 8h.01"></path>
                      <rect x="3" y="4" width="7" height="16" rx="1"></rect>
                      <path d="M21 4v16"></path>
                    </svg>
                  </span>
                  <div class="accordion-titles">
                    <p class="accordion-kicker">{{ section.kicker }}</p>
                    <p class="accordion-title">{{ section.title }}</p>
                  </div>
                </div>
                <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" :class="{ open: isSectionOpen(section.id) }">
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
              <transition name="accordion">
                <div v-if="isSectionOpen(section.id)" class="accordion-panel">
                  <div v-for="item in section.items" :key="item.term" class="accordion-row">
                    <span class="row-dot" aria-hidden="true"></span>
                    <div class="accordion-copy">
                      <p class="row-term">{{ item.term }}</p>
                      <p class="row-desc">{{ item.desc }}</p>
                      <a v-if="item.url" :href="item.url" target="_blank" rel="noopener noreferrer" class="text-cyan-200 text-sm underline">{{ item.label }} ↗</a>
                    </div>
                  </div>
                </div>
              </transition>
            </div>
          </div>

          <footer class="privacy-footer">
            <p class="privacy-note">{{ privacyIntro.note }}</p>
            <div class="privacy-footer-actions">
              <button type="button" class="ghost-close" @click="closePrivacy">{{ privacyIntro.close }}</button>
            </div>
          </footer>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import BrandLogo from '../components/BrandLogo.vue'
import SeasonMark from '../components/SeasonMark.vue'
import { updates, thesis } from '../data/updates'

const route = useRoute()
const lang = computed(() => route.name === 'en-home' ? 'en' : 'de')
const blogPath = computed(() => lang.value === 'de' ? '/blog' : '/blog/eng')

onMounted(() => {
  trustOutsideHandler = (e) => {
    const container = trustContainer.value
    if (container && !container.contains(e.target)) {
      activeTrust.value = ''
    }
  }
  document.addEventListener('click', trustOutsideHandler)
})
onBeforeUnmount(() => {
  if (trustOutsideHandler) {
    document.removeEventListener('click', trustOutsideHandler)
    trustOutsideHandler = null
  }
  if (privacyKeyHandler) {
    window.removeEventListener('keydown', privacyKeyHandler)
    privacyKeyHandler = null
  }
  if (privacyOutsideHandler) {
    document.removeEventListener('click', privacyOutsideHandler, true)
    privacyOutsideHandler = null
  }
  unlockBodyScroll()
})

const heroLines = computed(() => lang.value === 'en'
  ? ['What could you', 'automate in', 'your business?']
  : ['Was lässt sich', 'in deinem Betrieb', 'automatisieren?']
)
const heroSub = computed(() => lang.value === 'en'
  ? 'I’m Cedric Arnhold. I help small businesses work out which parts of a process they could automate. I’m also a first point of contact for questions about IT, security, privacy and your website.'
  : 'Ich bin Cedric Arnhold. Ich helfe kleinen Betrieben, Abläufe zu analysieren und Möglichkeiten zur Prozessautomatisierung zu erkennen. Auch bei Fragen zu IT, Sicherheit, Datenschutz und deiner Website bin ich eine erste Anlaufstelle.'
)
const ctaSecondary = computed(() => lang.value === 'en' ? 'Projects' : 'Projekte')

const trustBadges = computed(() => lang.value === 'en'
  ? [
      {
        title: 'Cookie-free',
        desc: 'No trackers or marketing cookies.',
        icon: 'cookie',
        detail: 'I use local fonts and scripts. ALTCHA protects the contact form against spam. You can clear your preferences via the cookie icon.'
      },
      {
        title: 'EU hosting',
        desc: 'Hosted in German data centres.',
        icon: 'shield',
        detail: 'The site runs on servers in Germany. External city data loads only when you request it.'
      },
      {
        title: 'Open source',
        desc: 'Code you can inspect and evolve.',
        icon: 'github',
        detail: 'This site uses Vue, Vite and ALTCHA. The project cards link to the source code on GitHub.'
      },
    ]
  : [
      {
        title: 'Cookie-frei', icon: 'cookie',
        desc: 'Keine Tracker oder Marketing-Cookies.',
        detail: 'Schriften und Skripte lade ich lokal. ALTCHA schützt das Kontaktformular vor Spam. Über das Cookie-Symbol kannst du deine Einstellungen löschen.'
      },
      {
        title: 'EU-Hosting', icon: 'shield',
        desc: 'Gehostet in deutschen Rechenzentren.',
        detail: 'Die Website läuft auf Servern in Deutschland. Externe Ortsdaten lädt die Galerie erst auf deinen Wunsch.'
      },
      {
        title: 'Open Source', icon: 'github',
        desc: 'Code, den du nachvollziehen kannst.',
        detail: 'Für diese Seite verwende ich Vue, Vite und ALTCHA. Bei meinen Beispielprojekten findest du den jeweiligen Quellcode auf GitHub.'
      },
    ]
)

const coverPet = new URL('../assets/Pictures/web/virtual-pet.webp', import.meta.url).href
const coverMetal = new URL('../assets/Pictures/mz24.png', import.meta.url).href
const trustContainer = ref(null)
const activeTrust = ref('')
let trustOutsideHandler = null
const updatesSection = ref(null)
const trustDetail = computed(() => trustBadges.value.find(b => b.title === activeTrust.value)?.detail)
const projectsSection = ref(null)
function scrollToSection(target) {
  target.value?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
function goToUpdates(){ scrollToSection(updatesSection) }
function goToProjects(){ scrollToSection(projectsSection) }
function toggleTrust(id){ activeTrust.value = activeTrust.value === id ? '' : id }

const projectsPreview = computed(() => lang.value === 'en'
  ? [
      {
        title: 'Virtual Pet',
        subtitle: 'University project',
        desc: 'Accounts, caring loops and high scores wrapped in a playful UI.',
        stack: ['Vue', 'TypeScript', 'SQL', 'Docker'],
        link: 'https://virtual-pet-bcky.onrender.com/',
        github: 'https://github.com/Cedric-CJ/virtual-pet',
        image: coverPet
      },
      {
        title: 'Metal Master Website',
        subtitle: 'Redesign & gallery',
        desc: 'Responsive relaunch with modern gallery, before/after slider and legal pages.',
        stack: ['Vue', 'JavaScript', 'Responsive', 'Gallery'],
        link: 'https://mz24.net/',
        github: 'https://github.com/Cedric-CJ/MZ24',
        image: coverMetal
      }
    ]
  : [
      {
        title: 'Virtuelles Haustier',
        subtitle: 'Studienprojekt',
        desc: 'Accounts, Pflege-Loops und Highscores in einer spielerischen UI.',
        stack: ['Vue', 'TypeScript', 'SQL', 'Docker'],
        link: 'https://virtual-pet-bcky.onrender.com/',
        github: 'https://github.com/Cedric-CJ/virtual-pet',
        image: coverPet
      },
      {
        title: 'Metallbaumeister',
        subtitle: 'Relaunch & Galerie',
        desc: 'Responsiver Relaunch mit moderner Galerie, Vorher/Nachher-Slider und angepassten Datenschutz-Informationen.',
        stack: ['Vue', 'JavaScript', 'Responsive', 'Galerie'],
        link: 'https://mz24.net/',
        github: 'https://github.com/Cedric-CJ/MZ24',
        image: coverMetal
      }
    ]
)

function setSpotlight(e){
  const el = e.currentTarget
  if (!el) return
  const rect = el.getBoundingClientRect()
const x = e.clientX - rect.left
const y = e.clientY - rect.top
el.style.setProperty('--x', `${x}px`)
el.style.setProperty('--y', `${y}px`)
}

const showPrivacy = ref(false)
const openPrivacySection = ref(null)
const privacyModalRef = ref(null)
let privacyKeyHandler = null
let privacyOutsideHandler = null
let bodyLocked = false
let lockedScrollY = 0

const privacyIntro = computed(() => lang.value === 'en'
  ? { kicker: 'Privacy & security', title: 'Start with a typical order',
      lead: 'Follow one enquiry from your website to the final invoice.',
      note: 'I can help you map the process. Legal advice, certification and implementation are outside this first discussion.', close: 'Close' }
  : { kicker: 'Datenschutz und Sicherheit', title: 'Ein Auftrag aus deinem Betrieb',
      lead: 'Geh eine Anfrage vom Formular auf deiner Website bis zur Rechnung durch.',
      note: 'Ich helfe dir, offene Fragen zu sammeln. Ich übernehme keine Rechtsberatung, Zertifizierung oder technische Umsetzung.', close: 'Schließen' }
)

const privacySections = computed(() => {
  const t = (de, en) => lang.value === 'en' ? en : de
  return [
    {
      id: 'principles', kicker: 'Website', title: t('Welche Angaben brauchst du wirklich?', 'What do you actually need to know?'),
      items: [
        { term: t('Anfrage', 'Enquiry'), desc: t('Reicht die E-Mail-Adresse für ein Angebot? Dann kann die Telefonnummer freiwillig bleiben. Halte fest, wofür du die Angaben brauchst und wer die Nachricht erhält.', 'If an email address is enough for a quote, the phone number can be optional. Record why you need each field and who receives the message.') },
        { term: t('Externe Dienste', 'Third-party services'), desc: t('Öffne die Website ohne Anmeldung. Welche Anbieter erhalten schon beim Laden Daten? Prüfe auch Karten, Videos und den Browserspeicher. § 25 TDDDG erfasst mehr als Cookies. Ohne Ausnahme ist vor dem Speichern oder Auslesen eine Einwilligung nötig.', 'Check which providers receive data before anyone signs in. Look at maps, videos and browser storage. Section 25 TDDDG covers more than cookies. Unless an exception applies, obtain consent before storing or accessing information.'), url: 'https://www.gesetze-im-internet.de/ttdsg/__25.html', label: '§ 25 TDDDG' }
      ]
    },
    {
      id: 'gdpr', kicker: t('DSGVO', 'GDPR'), title: t('Wo bleibt die Anfrage nach dem Angebot?', 'Where does the enquiry go after the quote?'),
      items: [
        { term: t('Kopien', 'Copies'), desc: t('Liegt die Nachricht noch im Postfach, im Kundenordner und in der Kalkulation? Kläre für jede Verwendung Zweck, Rechtsgrundlage, Zugriffe und Löschfrist. Informiere die Person schon bei der Erhebung.', 'Check the inbox, customer folder and spreadsheet. Identify the purpose, legal basis, access and retention for each use. Inform the person when collecting the data.') },
        { term: t('Dienstleister', 'Providers'), desc: t('Wer betreibt Postfach und Auftragssoftware? Prüfe, ob eine Auftragsverarbeitung vorliegt und welche Vereinbarungen und Garantien bei einer Übermittlung ins Ausland nötig sind.', 'Who hosts your mail and order system? Check processor roles, contracts and safeguards for international transfers.'), label: t('DSGVO, Art. 13, 28 und 44 ff.', 'GDPR, Articles 13, 28 and 44 onwards'), url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' }
      ]
    },
    {
      id: 'security', kicker: t('IT und Automatisierung', 'IT and automation'), title: t('Was passiert, wenn etwas schiefgeht?', 'What happens if something goes wrong?'),
      items: [
        { term: t('Freigabe', 'Approval'), desc: t('Eine Bestätigung enthält sieben Stück, bestellt waren sechs. Wer sieht beide Angaben und kann den Vorgang stoppen? Teste diesen Fall mit Beispieldaten, bevor echte Bestellungen verschickt werden.', 'A supplier confirms seven items when you ordered six. Who can see both figures and stop the process? Try this with sample data before sending real orders.') },
        { term: t('Ausfall', 'Outage'), desc: t('Wer kann auf das Postfach zugreifen, wenn die zuständige Person fehlt? Sind die Zugänge mit einem zweiten Faktor geschützt? Wann hat jemand den Auftragsordner zuletzt aus einem Backup wiederhergestellt?', 'Who can open the mailbox if the usual person is away? Do accounts use a second factor? When did someone last restore the orders folder from backup?') }
      ]
    },
    {
      id: 'nis2', kicker: 'NIS-2', title: t('Was betrifft deinen Betrieb?', 'Does your business fall within scope?'),
      items: [
        { term: t('Einordnung', 'Scope'), desc: t('In Deutschland gilt das Umsetzungsgesetz seit dem 6. Dezember 2025. Prüfe Tätigkeit, Branche, Größe und Sonderfälle nach § 28 BSIG. Eine Sicherheitsfrage deines Auftraggebers allein macht deinen Betrieb noch nicht meldepflichtig.', 'The German implementing law has applied since 6 December 2025. Check activities, sector, size and special cases under section 28 BSIG. A customer’s security questionnaire alone does not trigger statutory reporting duties.'), url: 'https://www.gesetze-im-internet.de/bsig_2025/__28.html', label: '§ 28 BSIG' },
        { term: t('Zuständigkeiten', 'Responsibilities'), desc: t('Für betroffene Einrichtungen gehören Risikomanagement, Registrierung und ein Meldeweg für erhebliche Sicherheitsvorfälle auf die Tagesordnung. Die Geschäftsleitung muss die Maßnahmen umsetzen und überwachen. Auch Zulieferer können vertragliche Anforderungen erhalten.', 'In-scope organisations need risk management, registration and a reporting process for significant incidents. Management must implement and oversee measures. Suppliers may also face contractual requirements.'), url: 'https://www.gesetze-im-internet.de/bsig_2025/BJNR12D0B0025.html', label: '§§ 30, 32, 33, 38 BSIG' },
        { term: t('Erste Schritte', 'First steps'), desc: t('Legt fest, wer einen Vorfall bewertet und wer das BSI informiert. Für erhebliche Vorfälle gilt grundsätzlich eine frühe Erstmeldung binnen 24 Stunden und eine Meldung binnen 72 Stunden ab Kenntnis. Prüft unabhängig davon, ob personenbezogene Daten betroffen sind und eine Meldung nach Art. 33 DSGVO nötig ist.', 'Decide who assesses incidents and contacts the BSI. Significant incidents generally require an early warning within 24 hours and a notification within 72 hours of awareness. Separately assess any personal data breach under Article 33 GDPR.'), url: 'https://mip2.bsi.bund.de/de/info-nis2-registrierung/', label: 'BSI · NIS-2' }
      ]
    }
  ]
})

function openPrivacy(){
  showPrivacy.value = true
  openPrivacySection.value = null
  lockBodyScroll()
}
function closePrivacy(){
  showPrivacy.value = false
  openPrivacySection.value = null
  unlockBodyScroll()
}

function isSectionOpen(id){
  return openPrivacySection.value === id
}
function toggleAccordion(id){
  openPrivacySection.value = openPrivacySection.value === id ? null : id
  scrollAccordionIntoView(id)
}

function scrollAccordionIntoView(id){
  if (typeof window === 'undefined' || window.innerWidth > 768) return
  try {
    const el = document.querySelector(`[data-section-id=\"${id}\"]`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } catch (e) {}
}

watch(showPrivacy, (visible) => {
  if (typeof window === 'undefined') return
  if (visible) {
    lockBodyScroll()
    if (privacyKeyHandler) {
      window.removeEventListener('keydown', privacyKeyHandler)
    }
    privacyKeyHandler = (e) => {
      if (e.key === 'Escape') closePrivacy()
    }
    window.addEventListener('keydown', privacyKeyHandler)

    if (privacyOutsideHandler) {
      document.removeEventListener('click', privacyOutsideHandler, true)
    }
    privacyOutsideHandler = (e) => {
      const modal = privacyModalRef.value
      if (!modal) return
      const target = e.target
      if (!modal.contains(target)) return
      const isAccordion = target.closest?.('.accordion-item')
      if (!isAccordion) {
        openPrivacySection.value = null
      }
    }
    document.addEventListener('click', privacyOutsideHandler, true)
  } else if (privacyKeyHandler) {
    window.removeEventListener('keydown', privacyKeyHandler)
    privacyKeyHandler = null
    if (privacyOutsideHandler) {
      document.removeEventListener('click', privacyOutsideHandler, true)
      privacyOutsideHandler = null
    }
    unlockBodyScroll()
  }
})

function lockBodyScroll(){
  if (typeof document === 'undefined' || bodyLocked) return
  lockedScrollY = typeof window !== 'undefined'
    ? window.scrollY || document.documentElement.scrollTop || 0
    : 0
  document.documentElement.classList.add('modal-open')
  document.body.classList.add('modal-open')
  document.body.style.position = 'fixed'
  document.body.style.width = '100%'
  document.body.style.top = `-${lockedScrollY}px`
  bodyLocked = true
}
function unlockBodyScroll(){
  if (typeof document === 'undefined' || !bodyLocked) return
  document.body.classList.remove('modal-open')
  document.documentElement.classList.remove('modal-open')
  document.body.style.position = ''
  document.body.style.width = ''
  document.body.style.top = ''
  if (typeof window !== 'undefined') {
    window.scrollTo(0, lockedScrollY || 0)
  }
  bodyLocked = false
}
</script>

<style scoped>
.thesis-quote { margin: 0 0 1.5rem; border-left: 3px solid var(--accent-raw); padding-left:1rem; font-size:clamp(1rem,2vw,1.25rem); color:#f1f8fe }
.thesis-quote cite { display:block; font-size:.875rem; color:#c8dae7; margin-top:.4rem }
.updates { margin: 1.5rem auto 4rem; max-width: 1080px }
.updates .projects-header { gap: .75rem; flex-wrap: wrap }
.updates .projects-header a, .update-card span, .update-card strong { color: var(--accent-label, var(--accent-raw)); font-weight: 600 }
.update-card { display: flex; flex-direction: column; gap: .65rem; padding: clamp(1.1rem, 3vw, 1.8rem); background: #101f2ad9 }
.update-card span { font: 600 .82rem monospace; letter-spacing: .07em; text-transform: uppercase }
.update-card h3 { font-weight: 700; font-size: clamp(1.25rem, 2.2vw, 1.55rem); line-height: 1.2 }
.update-card p { color: #cbd9e4; margin-bottom: .6rem }
.update-card strong { margin-top: auto }
.home-page{
  margin: 0;
  padding: 0;
}
.home-page.page-bottom-gap{
  padding-bottom: 2rem;
}
.home-page :deep(a){ text-decoration: none; }
.hero-banner{
  position: relative;
  min-height: calc(100svh - 2rem);
  display:flex;
  flex-direction:column;
  gap: 18px;
  text-align:center;
  margin:0 auto;
  padding: clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 4vw, 2rem) clamp(5rem, 8vh, 7rem);
  justify-content:center;
  width: min(100%, 1200px);
}
.hero-top{
  display:flex;
  align-items:center;
  justify-content:center;
  gap: 10px;
}
.hero-copy{
  width: min(100%, 860px);
  margin: 0 auto;
  padding: 0 0.75rem;
}
.brand-logo { width:clamp(150px, 16vw, 212px); height:auto }
.headline{
  margin-top: 4px;
  display:flex;
  flex-direction:column;
  gap: 4px;
  font-size: clamp(2.5rem, 4.8vw, 4rem);
  line-height: 1.08;
  letter-spacing: -.037em;
  font-weight: 750;
  color:#fff;
}
.headline .accent{ color: var(--accent-label, var(--accent-raw)); }
.subtitle{
  margin-top: 8px;
  color:#d9e7ee;
  font-size: clamp(1rem, 2.2vw, 1.1rem);
  max-width: min(66ch, 90vw);
  text-wrap: pretty;
  margin-left:auto;
  margin-right:auto;
}
.hero-actions{
  margin-top: 18px;
  display:flex;
  flex-wrap:wrap;
  gap: 12px;
  justify-content:center;
}
.cta{
  position: relative;
  border-radius: 14px;
  padding: 12px 18px;
  font-weight: 700;
  border:1px solid rgba(255,255,255,.12);
  background: rgba(255,255,255,.08);
  color:#eaf6f7;
  transition: all .2s ease;
}
.cta.small{
  padding: 10px 16px;
  font-size: 0.85rem;
}
.cta.primary{
  background: linear-gradient(135deg, rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 0.9), rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 1));
  color: var(--accent-text, #00111a);
  border-color: transparent;
  box-shadow: 0 10px 35px rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .35);
}
.cta.ghost:hover{ border-color: rgba(255,255,255,.25); }
.cta.primary:hover{ transform: translateY(-1px); }
.trust-group { width: 100%; margin: 22px auto 0 }
.trust-cards {
  display: grid; grid-template-columns: repeat(3, minmax(0,1fr));
  grid-auto-rows: 1fr; gap: clamp(12px, 2vw, 24px);
}
.trust-card {
  position: relative; display: flex; align-items: center; gap: 14px;
  min-width: 0; min-height: 116px; padding: 18px 26px 18px 18px;
  background: linear-gradient(140deg, #1a2c3cf2, #204c68d1);
  border: 1px solid #ffffff38; border-radius: 16px;
  text-align: left; transition: background-color .18s, border-color .18s;
}
.trust-card:hover, .trust-card[aria-expanded=true] { border-color: var(--accent-raw); background-color: #37546b }
.icon-badge {
  color:var(--accent-raw);
  display: grid; place-items:center; width:42px; height:42px; flex-shrink:0;
  border-radius:12px; border: 1px solid #ffffff30;
}
.card-text { display:grid; gap:.3rem; line-height:1.4; hyphens:none }
.card-text strong { color:white; font-size:1.05rem }
.card-text span { color:#d5dfeb; font-size:.92rem }
.disclosure { position:absolute; right:10px; top:12px; color:#bcd3de; transition:transform .18s }
[aria-expanded=true] .disclosure { transform:rotate(180deg); color:var(--accent-raw) }
#trust-detail { margin-top:12px; padding:16px 20px; border:1px solid #ffffff25; background:#0d1e2ded; border-radius:14px; text-align:left }
@media (min-width: 641px) and (max-width: 970px) {
  .trust-card { flex-direction:column; padding:16px; gap:10px; text-align:center }
}
@media (max-width:640px) {
  .trust-cards { grid-template-columns: 1fr }
  .trust-card { min-height: 94px; padding:14px 28px 14px 14px }
}
.scroll-indicator{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:8px;
  cursor: pointer;
}
.mouse{
  width:26px; height:42px;
  border:2px solid rgba(255,255,255,.4);
  border-radius: 14px;
  position: relative;
  margin-top: clamp(10px,4vh,36px);
}
.wheel{
  width:4px; height:10px;
  background: rgba(255,255,255,.7);
  border-radius: 999px;
  position:absolute; left:50%; top:8px;
  transform: translateX(-50%);
  animation: wheel 1.4s infinite;
}
@keyframes wheel{
  0%{ opacity:1; transform: translate(-50%,0); }
  100%{ opacity:0; transform: translate(-50%,10px); }
}
.swipe-dot{
  display:none;
  width:8px; height:8px; border-radius:999px;
  background: rgba(255,255,255,.7);
}
.contact-cta{
  margin-top: clamp(2rem, 4vw, 3rem);
  display:flex;
  justify-content:center;
}
.contact-card{
  background: linear-gradient(170deg, rgba(12,21,32,.92), rgba(20,48,66,.88));
  border:1px solid rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .25);
  border-radius: 22px;
  padding: clamp(28px, 4vw, 46px) clamp(22px, 4vw, 42px);
  text-align:center;
  box-shadow: 0 24px 80px rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .2);
}
.contact-card h3{ color:#fff; font-size: clamp(1.6rem,3vw,2.2rem); font-weight:800; }
.contact-card p{ color:#d1d9e2; margin: 14px 0 32px; }
.contact-card .cta.primary{
  margin-top: 6px;
  padding: 14px 22px;
}

.projects-section{
  margin-top: clamp(2.5rem, 4vw, 3.5rem);
  position: relative;
  text-align: left;
  width: min(100%, 1280px);
  margin-left: auto;
  margin-right: auto;
}
.projects-header{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap: 1rem;
}
.projects-header h2{
  font-size: clamp(1.6rem, 5vw, 2.3rem);
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.projects-grid{
  margin-top: 1.5rem;
  display:grid;
  grid-template-columns: repeat(auto-fit, minmax(280px,1fr));
  gap: 1.5rem;
}
.project-card{
  background: rgba(5,10,20,.6);
  border:1px solid rgba(255,255,255,.08);
  border-radius: 20px;
  overflow: hidden;
  min-height: 320px;
  display:flex;
  flex-direction:column;
}
.project-image{
  width:100%; object-fit:cover;
  width: 100%;
  aspect-ratio: 16 / 9;
  height: clamp(180px, 26vw, 240px);
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid rgba(255,255,255,.08);
}
.project-content{
  padding: 1.2rem;
  display:flex;
  flex-direction:column;
  gap: 0.65rem;
  flex: 1;
}
.project-kicker{
  font-size: 0.85rem;
  color: #a1b4ca;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}
.project-content h3{
  margin: 0;
  color: #fff;
  font-size: 1.35rem;
}
.project-desc{
  color:#d7e2ef;
  font-size: 0.95rem;
  line-height: 1.4;
}
.project-tags{
  list-style:none;
  margin:0;
  padding:0;
  display:flex;
  flex-wrap:wrap;
  gap:0.4rem;
}
.project-tags li{
  font-size: 0.75rem;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  border: 1px solid rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .6);
  color: #fff;
  background: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 0.08);
}
.project-actions{
  margin-top: auto;
  display:flex;
  gap: 0.6rem;
}
.project-btn{
  flex:1;
  text-align:center;
  text-decoration:none;
  padding: 0.65rem 0;
  border-radius: 999px;
  font-weight: 600;
  transition: transform .2s ease, box-shadow .25s ease;
}
.project-btn.primary{
  background: linear-gradient(135deg, rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .9), rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 1));
  color: var(--accent-text, #00111a);
  box-shadow: 0 10px 30px rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .25);
}
.project-btn.ghost{
  border:1px solid rgba(255,255,255,.2);
  color:#fff;
  background: rgba(255,255,255,.05);
}
.project-btn:hover{
  transform: translateY(-1px);
}

@media (min-width: 769px) and (max-width: 1100px){
  .hero-banner{
    padding: 1.25rem 1rem 4.5rem;
  }
  .projects-grid{
    grid-template-columns: repeat(auto-fit, minmax(240px,1fr));
  }
}

@media (max-width: 768px){
  .home-page{ padding: 0; }
  .hero-banner{
    min-height: 94vh;
    padding: 2.25rem 0 1rem;
  }
  .headline{ font-size: clamp(1.45rem, 7vw, 2.6rem); line-height: 1.22; }
  .subtitle{
    font-size: 0.95rem;
    max-width: 32ch;
  }
  .hero-actions{
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    max-width: 390px; margin-inline: auto;
  }
  .cta{ width: 100%; text-align: center; }
  .contact-cta{
    margin-top: clamp(3rem, 8vw, 3.8rem);
  }
  .contact-card{
    margin-top: clamp(0.75rem, 5vw, 1.4rem);
  }
  .mouse{ display:none; }
  .swipe-dot{
    display:block;
    animation: swipe 1.2s ease-in-out infinite;
    position: relative;
  }
  .projects-grid{
    grid-template-columns: 1fr;
  }
  .project-card{
    min-height: auto;
  }
  .project-image{
    aspect-ratio: 4 / 3;
    height: clamp(120px, 26vw, 160px);
  }
  .project-content{
    padding: 1rem;
  }
  .project-content h3{
    font-size: 1.15rem;
  }
  .project-desc{
    font-size: 0.85rem;
  }
  .project-tags{
    gap: 0.3rem;
  }
  .project-tags li{
    font-size: 0.65rem;
    padding: 0.2rem 0.5rem;
  }
  .project-actions{
    flex-direction: column;
  }
  .project-btn{
    font-size: 0.9rem;
    padding: 0.55rem 0;
  }
  .scroll-indicator { display: none }
  .scroll-indicator{
    margin-top: 12px;
  }
}

.section-fade-enter-active,
.section-fade-leave-active{
  transition: opacity .45s ease, transform .45s ease;
}
.section-fade-enter-from,
.section-fade-leave-to{
  opacity: 0;
  transform: translateY(18px);
}
@keyframes swipe{
  0%{ transform: translateY(0); opacity: .7; }
  50%{ transform: translateY(8px); opacity: 1; }
  100%{ transform: translateY(0); opacity: .7; }
}

.privacy-overlay{
  position: fixed;
  inset: 0;
  z-index: 320;
  display:flex;
  align-items:center;
  justify-content:center;
  padding: clamp(12px, 4vw, 24px);
}
.privacy-backdrop{
  position:absolute;
  inset:0;
  background: rgba(0,0,0,.48);
  backdrop-filter: blur(10px);
}
.privacy-modal{
  position: relative;
  z-index:1;
  width: min(92vw, 760px);
  max-height: calc(100vh - 32px);
  padding: clamp(16px, 3vw, 24px);
  background: rgba(10,15,20,.92);
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,.45), 0 0 0 1px rgba(255,255,255,.03);
  display:flex;
  flex-direction:column;
  gap: 16px;
  overflow: hidden;
}
.privacy-header{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap: 12px;
}
.privacy-heading{
  display:flex;
  gap: 12px;
  align-items:flex-start;
}
.privacy-icon{
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display:flex;
  align-items:center;
  justify-content:center;
  background: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .12);
  border: 1px solid rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .35);
  color: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 1);
  box-shadow: 0 8px 20px rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .18);
}
.privacy-heading-text h3{
  margin: 4px 0 6px;
}
.privacy-title{
  color:#fff;
  font-size: clamp(1.15rem, 2.6vw, 1.55rem);
  font-weight: 700;
  line-height: 1.25;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.privacy-lead{
  color: #d5deea;
  max-width: 48ch;
  font-size: 0.95rem;
}
.privacy-close{
  display:flex;
  align-items:center;
  justify-content:center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,.18);
  background: rgba(255,255,255,.08);
  color:#dce8f4;
  transition: transform .15s ease, opacity .2s ease, border-color .2s ease;
}
.privacy-close:hover{ transform: translateY(-1px); border-color: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .55); color: #fff; }
.privacy-close:active{ opacity: .9; }

.privacy-body{
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 4px 22px;
  display:flex;
  flex-direction:column;
  gap: 12px;
  max-height: min(520px, 70vh);
  overscroll-behavior: contain;
  scroll-padding-bottom: 28px;
}
.privacy-body::-webkit-scrollbar{ width: 6px; }
.privacy-body::-webkit-scrollbar-thumb{ background: rgba(255,255,255,.12); border-radius: 999px; }

.accordion-item{
  flex-shrink: 0;
  background: rgba(255,255,255,.025);
  border:1px solid rgba(255,255,255,.08);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 14px 35px rgba(0,0,0,.26);
  transition: opacity .32s ease, transform .32s ease, border-color .32s ease, box-shadow .32s ease;
  will-change: opacity, transform;
}
.accordion-trigger{
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap: 10px;
  padding: 12px 14px;
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
}
.accordion-left{
  display:flex;
  align-items:center;
  gap: 12px;
}
.section-icon{
  width: 34px;
  height: 34px;
  border-radius: 12px;
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.08);
  display:flex;
  align-items:center;
  justify-content:center;
  color: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), 1);
}
.accordion-titles{
  display:flex;
  flex-direction:column;
  gap: 2px;
  text-align:left;
}
.accordion-kicker{
  font-size: 0.8rem;
  color: #9fb6c7;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.accordion-title{
  color:#fff;
  font-weight: 700;
  font-size: 1rem;
}
.chevron{
  transition: transform .18s ease;
  color:#cbd8e6;
}
.chevron.open{ transform: rotate(180deg); }
.accordion-panel{
  padding: 12px 14px 22px;
  display:flex;
  flex-direction:column;
  gap: 12px;
  background: rgba(0,0,0,.05);
  border-top: 1px solid rgba(255,255,255,.06);
  max-height: min(200px, 70vh);
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  scroll-padding-bottom: 28px;
  touch-action: pan-y;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
}
.accordion-item[data-section-id="principles"] .accordion-panel{
  min-height: 0;
  max-height: min(200px, 70vh);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
}

@media (min-width: 769px){
  .privacy-body{
    align-items: stretch;
  }
  .accordion-item{
    flex-shrink: 0;
  }
}

.accordion-row{
  display:flex;
  align-items:flex-start;
  gap: 12px;
  padding: 2px 0;
}
.row-dot{
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: radial-gradient(circle, rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .95) 0%, rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .3) 68%);
  margin-top: 4px;
  flex-shrink: 0;
}
.accordion-copy{
  display:flex;
  flex-direction:column;
  gap: 4px;
}
.row-term{
  color:#e7f4ff;
  font-weight: 700;
  font-size: 0.95rem;
}
.row-desc{
  color:#d1d9e2;
  font-size: 0.92rem;
  line-height: 1.48;
}

.privacy-footer{
  display:flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items:center;
  justify-content:space-between;
  border-top: 1px solid rgba(255,255,255,.08);
  padding-top: 12px;
}
.privacy-note{
  color:#c5d4e4;
  font-size: 0.9rem;
  max-width: 46ch;
}
.privacy-footer-actions{
  display:flex;
  align-items:center;
  gap: 10px;
  flex-wrap: wrap;
}
.ghost-close{
  border: 1px dashed rgba(255,255,255,.22);
  background: transparent;
  color:#d8e6f2;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
}
.ghost-close:hover{ border-color: rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .6); color:#fff; }

.accordion-enter-active,
.accordion-leave-active{
  transition: opacity .32s ease, transform .32s ease;
}
.accordion-enter-from,
.accordion-leave-to{
  opacity: 0;
  transform: translateY(-8px) scaleY(.98);
}
.accordion-enter-to,
.accordion-leave-from{
  opacity: 1;
  transform: translateY(0) scaleY(1);
}

@media (max-width: 640px){
  .privacy-modal{
    width: min(96vw, 620px);
    max-height: calc(100vh - 20px - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    padding: 14px;
    box-shadow: 0 18px 60px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.04);
  }
  .privacy-header{
    padding-top: max(4px, env(safe-area-inset-top));
  }
  .privacy-footer{
    padding-bottom: max(6px, env(safe-area-inset-bottom));
  }
  .privacy-header{
    align-items:flex-start;
  }
  .privacy-heading{
    align-items:flex-start;
  }
  .privacy-lead{
    font-size: 0.9rem;
  }
  .privacy-footer{
    flex-direction: column;
    align-items:flex-start;
  }
  .privacy-footer-actions{
    width: 100%;
  }
  .privacy-footer-actions a,
  .privacy-footer-actions button{
    width: 100%;
    justify-content: center;
    text-align: center;
  }
  .privacy-body{
    max-height: min(470px, 72vh);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
  .accordion-item{
    transition: opacity .34s ease, transform .34s ease, max-height .36s ease, margin .36s ease;
  }
  .accordion-hidden-mobile{
    display:none;
    opacity: 0;
    max-height: 0;
    margin: 0;
    padding: 0;
    pointer-events: none;
    transform: translateY(-4px);
    overflow: hidden;
  }
  .row-dot{
    margin-top: 3px;
  }
  .accordion-panel{
    padding: 10px 12px clamp(56px, 12vh, 90px);
    max-height: min(400px, 72vh);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    min-height: 0;
    scrollbar-width: thin;
  }
  .accordion-item[data-section-id="principles"] .accordion-panel{
    max-height: min(400px, 72vh);
    padding: 10px 12px clamp(56px, 12vh, 90px);
    min-height: 0;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  }
}

@media (max-width: 480px){
  .headline{
    font-size: clamp(1.22rem, 6.7vw, 1.95rem);
    line-height: 1.2;
  }

}

@media (max-width: 400px){
  .privacy-body{
    padding:4px 4px 0px;
    gap: 5px;
    max-height: min(520px, 78vh);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
  .privacy-modal{
    gap: 12px;
    padding: 12px;
  }
  .privacy-icon{
    width: 40px;
    height: 40px;
  }
  .privacy-title{
    font-size: 1.1rem;
    line-height: 1.25;
  }
  .privacy-lead{
    font-size: 0.9rem;
    line-height: 1.4;
  }
  .accordion-trigger{
    padding: 10px 12px;
  }
  .accordion-kicker{
    font-size: 0.75rem;
  }
  .accordion-title{
    font-size: 0.95rem;
  }
  .accordion-panel{
    padding: 10px 12px clamp(56px, 12vh, 90px);
    gap: 10px;
    max-height: min(400px, 78vh);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    min-height: 0;
    scrollbar-width: thin;
  }
  .row-term{
    font-size: 0.9rem;
  }
  .row-desc{
    font-size: 0.88rem;
    line-height: 1.45;
  }
  .privacy-note{
    font-size: 0.88rem;
  }
  .ghost-close{
    font-size: 0.95rem;
    padding: 10px 12px;
  }

  .accordion-item[data-section-id="security"] .accordion-panel{
    padding: 10px 12px clamp(56px, 12vh, 90px);
    max-height: min(400px, 78vh);
  }
  .accordion-item[data-section-id="principles"] .accordion-panel{
    padding: 10px 12px clamp(56px, 12vh, 90px);
    max-height: min(400px, 78vh);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    min-height: 0;
    scrollbar-gutter: stable;
    scrollbar-width: thin;
  }
  .accordion-item[data-section-id="privacy"] .accordion-panel{
    padding: 10px 12px clamp(56px, 12vh, 90px);
    max-height: min(400px, 78vh);
  }
}
:global(body.modal-open),
:global(html.modal-open){
  overflow: hidden;
  overscroll-behavior: contain;
  touch-action: pan-y;
}
:global(body.modal-open){
  position: fixed;
  width: 100%;
  height: 100%;
}

.privacy-overlay{
  touch-action: pan-y;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.privacy-modal{
  touch-action: pan-y;
}
.privacy-body{
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

/* Global scrollbar styling */
:global(body){
  scrollbar-color: rgba(255,255,255,.35) rgba(12,18,28,.7);
  scrollbar-width: thin;
}
:global(::-webkit-scrollbar){
  width: 10px;
}
:global(::-webkit-scrollbar-track){
  background: rgba(12,18,28,.7);
  border-radius: 999px;
}
:global(::-webkit-scrollbar-thumb){
  background: linear-gradient(180deg, rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .9), rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .55));
  border-radius: 999px;
  border: 2px solid rgba(12,18,28,.7);
}
.accordion-item[data-section-id="principles"] .accordion-panel::-webkit-scrollbar{
  width: 8px;
}
.accordion-item[data-section-id="principles"] .accordion-panel::-webkit-scrollbar-track{
  background: rgba(12,18,28,.65);
  border-radius: 999px;
}
.accordion-item[data-section-id="principles"] .accordion-panel::-webkit-scrollbar-thumb{
  background: linear-gradient(180deg, rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .9), rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .55));
  border-radius: 999px;
  border: 2px solid rgba(12,18,28,.7);
}
/* A single scroll area keeps the full guide reachable on short screens. */
.privacy-modal { overflow-y:auto; max-height:calc(100dvh - 32px) }
.privacy-body { flex:0 0 auto; max-height:none; overflow:visible }
.privacy-body .accordion-item[data-section-id] .accordion-panel { max-height:none; overflow:visible; padding-bottom:18px }
</style>
