<template>
  <section class="page-auto-contrast space-y-8">
    <div class="glass-card p-6 md:p-8 hero-grid">
      <div class="space-y-3">
        <p class="pill-badge text-xs px-3 py-1">{{ copy.hero.pill }}</p>
        <h1 class="text-white text-3xl font-semibold leading-tight">
          {{ copy.hero.title }}
        </h1>
        <p class="text-zinc-200 max-w-2xl">
          {{ copy.hero.lead }}
        </p>
        <div class="flex flex-wrap gap-2">
          <span v-for="tag in copy.hero.tags" :key="tag" class="chip">{{ tag }}</span>
        </div>
      </div>
      <div class="hero-media">
        <div class="media-frame">
          <div class="media-overlay">
            <p class="text-white font-semibold text-lg">{{ copy.hero.media.title }}</p>
            <p class="text-sm text-zinc-200">{{ copy.hero.media.desc }}</p>
            <ul class="text-xs text-zinc-300 space-y-1 mt-3">
              <li v-for="item in copy.hero.media.list" :key="item">• {{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-4">
      <article
        v-for="(card, idx) in copy.infoCards"
        :key="idx"
        class="spotlight-card p-5 h-full flex flex-col gap-2"
        @mousemove="setSpotlight"
        @touchmove="setSpotlight"
      >
        <p class="text-cyan-200 text-sm font-mono">{{ card.kicker }}</p>
        <h3 class="text-white text-xl font-semibold leading-tight">{{ card.title }}</h3>
        <p class="text-sm text-zinc-200 leading-relaxed whitespace-pre-line">{{ card.body }}</p>
      </article>
    </div>

    <div class="glass-card p-6 md:p-8 space-y-5">
      <div class="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p class="pill-badge text-xs px-3 py-1">{{ copy.sectionsPill }}</p>
          <h2 class="text-white text-2xl font-semibold mt-2">{{ copy.sectionsTitle }}</h2>
          <p class="text-zinc-300 max-w-3xl">{{ copy.sectionsLead }}</p>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-4">
        <article
          v-for="(section, idx) in copy.sections"
          :key="idx"
          class="spotlight-card p-5 flex flex-col gap-3"
          @mousemove="setSpotlight"
          @touchmove="setSpotlight"
        >
          <h3 class="text-white text-lg font-semibold leading-tight">{{ section.title }}</h3>
          <p v-for="(p, i) in section.paragraphs" :key="i" class="text-sm text-zinc-200 leading-relaxed">
            {{ p }}
          </p>
          <ul v-if="section.list" class="text-sm text-zinc-200 space-y-1 list-disc pl-4">
            <li v-for="item in section.list" :key="item">{{ item }}</li>
          </ul>
          <div v-if="section.actions" class="flex gap-2 flex-wrap pt-1">
            <a
              v-for="action in section.actions"
              :key="action.label"
              :href="action.href"
              class="glass-btn-secondary px-3 py-2 rounded-md text-sm"
              target="_blank"
              rel="noreferrer"
            >
              {{ action.label }}
            </a>
          </div>
        </article>
      </div>

      <div class="media-note">
        <div>
          <p class="text-white font-semibold">{{ copy.mediaNote.title }}</p>
          <p class="text-sm text-zinc-200">{{ copy.mediaNote.body }}</p>
        </div>
        <div class="badge-list">
          <span v-for="item in copy.mediaNote.badges" :key="item" class="chip">{{ item }}</span>
        </div>
      </div>
    </div>

    <div class="glass-card p-6 md:p-8">
      <div class="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div>
          <h3 class="text-white text-xl font-semibold">{{ copy.meta.title }}</h3>
          <p class="text-zinc-300">{{ copy.meta.desc }}</p>
        </div>
        <p class="text-sm text-zinc-400">{{ copy.meta.updated }} {{ formattedDate }}</p>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="bg-white/5 border border-white/10 rounded-lg p-4">
          <p class="text-white font-semibold">{{ copy.meta.contact.title }}</p>
          <p class="text-sm text-zinc-200 leading-relaxed mt-2">
            Cedric Jon Arnhold<br>
            Yalova Str. 4<br>
            72108 Rottenburg, {{ lang === 'en' ? 'Germany' : 'Deutschland' }}
          </p>
          <p class="text-sm text-zinc-200 mt-3">
            {{ copy.meta.contact.phone }}
            <br>
            <a class="text-ice underline" :href="`mailto:${emailAddress}`">{{ emailAddress }}</a>
          </p>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-lg p-4">
          <p class="text-white font-semibold">{{ copy.meta.openSource.title }}</p>
          <p class="text-sm text-zinc-200 leading-relaxed mt-2">{{ copy.meta.openSource.body }}</p>
          <a class="glass-btn px-3 py-2 rounded-md inline-flex mt-3" href="https://github.com/Cedric-CJ/AboutMe/tree/v2" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const lang = computed(() => {
  const n = String(route.name || '')
  if (n.startsWith('de-')) return 'de'
  if (n.startsWith('en-')) return 'en'
  try {
    const pref = localStorage.getItem('preferred_lang')
    if (pref === 'de' || pref === 'en') return pref
  } catch (e) {}
  return 'de'
})

const emailAddress = 'info@specialcode.de'

const formattedDate = computed(() => lang.value === 'en' ? '17 December 2026' : '17. Dezember 2026')
const copy = computed(() => {
  const t = (de, en) => lang.value === 'en' ? en : de
  return {
    hero: {
      pill: t('Datenschutz', 'Privacy'),
      title: t('Datenschutzerklärung', 'Privacy notice'),
      lead: t('Hier erfährst du, welche Daten beim Besuch dieser Website und bei einer Kontaktaufnahme verarbeitet werden.', 'This page explains what happens to your data when you visit this site or contact me.'),
      tags: [t('Keine Werbung', 'No ads'), t('Kein Tracking', 'No tracking')],
      media: {
        title: t('Auf einen Blick', 'At a glance'),
        desc: t('Die Seite funktioniert ohne Marketingcookies und Analysewerkzeuge.', 'The site works without marketing cookies or analytics.'),
        list: [t('Lokale Bilder und Videos', 'Local images and videos'), t('Externe Ortsdaten nur auf Wunsch', 'External city data on request'), t('Eigener Spamschutz', 'Local spam protection')]
      }
    },
    infoCards: [
      { kicker: 'Hosting', title: 'netcup GmbH', body: t('Beim Aufruf verarbeitet mein Hoster in Deutschland die IP-Adresse, Zeitpunkt, angeforderte Seite, Status und Browserkennung. Ich nutze die Protokolle zur Fehleranalyse und zum Schutz vor Missbrauch.', 'My hosting provider in Germany processes your IP address, time, requested page, status and browser identifier. Logs help diagnose errors and prevent abuse.') },
      { kicker: t('Betrieb', 'Operation'), title: t('Zweck und Dauer', 'Purpose and duration'), body: t('Der sichere Betrieb ist mein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Zugriffsprotokolle werden nur so lange aufbewahrt, wie sie zur Erkennung von Störungen und Angriffen erforderlich sind. Bei einem konkreten Vorfall können betroffene Einträge bis zur Klärung erforderlich sein.', 'Secure operation is my legitimate interest under Article 6(1)(f) GDPR. Access logs are retained only as long as needed to detect faults and attacks. Specific entries may be needed longer to investigate an incident.') },
      { kicker: t('Verantwortlicher', 'Controller'), title: 'Cedric Jon Arnhold', body: t('Bei Fragen zur Verarbeitung oder zu deinen Rechten erreichst du mich unter info@specialcode.de. Die vollständige Anschrift steht unten.', 'For privacy questions or requests, email info@specialcode.de. My postal address is below.') }
    ],
    sectionsPill: t('Deine Daten', 'Your data'),
    sectionsTitle: t('Was passiert bei welcher Aktion?', 'What happens when you use the site?'),
    sectionsLead: t('Du kannst die Inhalte auch ohne Nachricht, gespeicherten Lesestatus oder externe Ortsdaten nutzen.', 'You can browse without contacting me, saving reading history or requesting external city data.'),
    sections: [
      {
        title: t('Kontaktformular und E-Mail', 'Contact form and email'),
        paragraphs: [
          t('Im Formular brauche ich Name, E-Mail-Adresse, Betreff und Nachricht, damit ich deine Anfrage zuordnen und beantworten kann. Ohne diese Angaben lässt sich das Formular nicht absenden. Du kannst mir auch direkt schreiben.', 'The form requires your name, email, subject and message so I can identify and answer your enquiry. You can also email me directly.'),
          t('Mein Mailanbieter verarbeitet die Nachricht für die Zustellung und die Eingangsbestätigung. Bei konkreten Anfragen zu einem möglichen Vertrag mit dir gilt Art. 6 Abs. 1 lit. b DSGVO. Sonstige Anfragen beantworte ich aus berechtigtem Interesse an der Kommunikation nach lit. f. Ich lösche die Korrespondenz nach Abschluss der Anfrage, sobald keine gesetzlichen Aufbewahrungspflichten oder konkreten Rechtsansprüche mehr entgegenstehen.', 'My mail provider handles delivery and confirmation. Article 6(1)(b) GDPR applies to steps you request towards a contract with you. For other correspondence my legitimate interest in responding applies under point (f). I delete messages after the matter is resolved, subject to statutory retention and specific legal claims.')
        ]
      },
      {
        title: t('Schutz vor Spam', 'Spam prevention'),
        paragraphs: [
          t('ALTCHA stellt deinem Browser eine Rechenaufgabe von meinem Server. Beim Absenden prüft der Server die Lösung. Zum Schutz vor Mehrfachversand verarbeitet er für zehn Sekunden eine aus der IP-Adresse gebildete pseudonyme Kennung und für zehn Minuten die Signatur der Aufgabe. Abgelaufene Einträge werden beim nächsten erfolgreichen Eintrag entfernt.', 'ALTCHA provides a computational challenge from my server. On submission the server checks the answer. To prevent duplicate submissions, a pseudonymous identifier derived from the IP address is effective for ten seconds and the challenge signature for ten minutes. Expired records are removed on the next successful write.'),
          t('Rechtsgrundlage ist mein berechtigtes Interesse am Schutz des Formulars vor Missbrauch nach Art. 6 Abs. 1 lit. f DSGVO. Über einen Vertrag oder eine Anfrage wird nicht automatisch entschieden.', 'Preventing abuse is my legitimate interest under Article 6(1)(f) GDPR. No automated decision is made about your enquiry or a contract.')
        ]
      },
      {
        title: t('Einstellungen und Entwürfe', 'Settings and drafts'),
        paragraphs: [
          t('Die Sprache ergibt sich aus der Seitenadresse. Wenn du eine Akzentfarbe wählst oder saisonale Motive abschaltest, merkt sich dein Browser diese Auswahl im lokalen Speicher. Diese Speicherung dient der ausdrücklich gewählten Funktion (§ 25 Abs. 2 Nr. 2 TDDDG). Mein berechtigtes Interesse ist es, deine Auswahl beim nächsten Besuch anzuwenden (Art. 6 Abs. 1 lit. f DSGVO).', 'Language follows the URL. If you choose a colour or turn off seasonal decorations, local storage retains that choice for the requested function (section 25(2) no. 2 TDDDG). Applying your preference on return is my legitimate interest under Article 6(1)(f) GDPR.'),
          t('Nur auf Wunsch speichere ich den Lesestatus lokal und deinen Kontaktentwurf beim Schließen des Formulars im aktuellen Tab. Mit deiner Auswahl willigst du nach § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO ein. Du kannst die Auswahl jederzeit für die Zukunft zurücknehmen. Das berührt die Rechtmäßigkeit der bisherigen Verarbeitung nicht.', 'If you opt in, read markers are stored locally and your contact draft is saved in this tab when you close the form. Consent is based on section 25(1) TDDDG and Article 6(1)(a) GDPR. You can withdraw it at any time without affecting earlier lawful processing.'),
          t('Der Entwurf endet mit dem Absenden oder dem Ende der Tabsitzung. Einstellungen und Lesestatus bleiben bis zur Änderung oder Löschung. Über das Cookiesymbol und „Lokale Daten löschen“ entfernst du die gespeicherten Angaben. Bereits verschickte Nachrichten bleiben davon unberührt.', 'Drafts expire on submission or when the tab session ends. Settings and read markers remain until changed or deleted. Use the cookie icon and “Clear local data” to erase them. This does not delete messages already sent.')
        ]
      },
      {
        title: t('Städtegalerie und externe Links', 'City gallery and external links'),
        paragraphs: [
          t('Die Ortsbilder und Grunddaten liegen auf meinem Server. Erst mit „Externe Ortsdaten und Kurse laden“ fragt dein Browser Wikidata und je nach Währung exchangerate.host und gegebenenfalls Frankfurter ab. Dabei erhalten die Anbieter deine IP-Adresse, technische Anfragedaten und den abgefragten Ort oder die Währung. Es geht um die abgebildete Stadt, nicht um deinen Standort.', 'Photos and basic city information are local. Only “Load external city data and rates” requests Wikidata and, depending on currency, exchangerate.host and possibly Frankfurter. They receive your IP address, technical request data and the requested city or currency. Your own location is not requested.'),
          t('Mein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO ist die Anzeige der angeforderten Zusatzinformationen. Die Daten bleiben in der geöffneten Galerie. Anbieter können Anfragen außerhalb des EWR, insbesondere in den USA, verarbeiten. Für ihre eigene Speicherung gelten die Hinweise der jeweiligen Anbieter. Externe Links öffnen die verlinkte Seite erst beim Anklicken.', 'My legitimate interest under Article 6(1)(f) GDPR is to display the requested details. The results stay in the open gallery. Providers may process requests outside the EEA, including in the US. Their notices describe their own retention. External links open only when clicked.')
        ],
        actions: [{label:'Wikimedia',href:'https://foundation.wikimedia.org/wiki/Policy:Privacy_policy'}, {label:'exchangerate.host',href:'https://exchangerate.host/privacy'}, {label:'Frankfurter',href:'https://frankfurter.dev/'}]
      },
      {
        title: t('Auskunft und Widerspruch', 'Access and objection'),
        paragraphs: [
          t('Du kannst Auskunft und Berichtigung verlangen. Unter den gesetzlichen Voraussetzungen hast du Anspruch auf Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Schreib mir dafür an info@specialcode.de.', 'You can ask for access and correction. Subject to the legal conditions, you can request deletion, restriction and portability. Email info@specialcode.de.'),
          t('Bei Verarbeitung aufgrund berechtigter Interessen kannst du aus Gründen deiner besonderen Situation jederzeit widersprechen (Art. 21 DSGVO). Dann endet die Verarbeitung, sofern keine zwingenden überwiegenden Gründe oder Gründe zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen vorliegen.', 'You may object at any time on grounds relating to your particular situation where processing relies on legitimate interests (Article 21 GDPR). Processing then stops unless compelling overriding grounds or legal claims justify continuing.')
        ]
      },
      {
        title: t('Beschwerde', 'Complaints'),
        paragraphs: [t('Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, etwa an deinem Wohnort, deinem Arbeitsort oder am Ort eines möglichen Verstoßes. In Baden-Württemberg ist der Landesbeauftragte für den Datenschutz und die Informationsfreiheit eine Anlaufstelle.', 'You may complain to a supervisory authority, including where you live or work or where the alleged infringement took place. In Baden-Württemberg you can contact the state data protection commissioner.')],
        actions: [{ label: 'LfDI Baden-Württemberg', href: 'https://www.baden-wuerttemberg.datenschutz.de/beschwerde/' }]
      }
    ],
    mediaNote: {
      title: t('Bilder, Videos und Schriften', 'Images, videos and fonts'),
      body: t('Die Videos der Deutschlandtour laden beim Öffnen des Beitrags direkt von meinem Server. Die Seite verwendet lokale Grafiken und Systemschriften.', 'Opening the Germany tour loads its videos from my server. Graphics and fonts are local.'),
      badges: [t('Ohne externe Player', 'No external players')]
    },
    meta: {
      title: t('Kontakt und Quellcode', 'Contact and source code'), desc: t('Fragen zum Datenschutz beantworte ich gern.', 'Get in touch with privacy questions.'),
      updated: t('Stand', 'Updated'),
      contact: { title: t('Verantwortlicher', 'Controller'), phone: '+49 1578 5550053' },
      openSource: { title: 'Open Source', body: t('Hier findest du den Quellcode der Website.', 'View the source code for this site.') }
    }
  }
})

function setSpotlight(e){
  const el = e.currentTarget
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  el.style.setProperty('--x', `${x}px`)
  el.style.setProperty('--y', `${y}px`)
}
</script>

<style scoped>
.hero-grid{
  display:grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%,260px),1fr));
  gap: 20px;
}
.hero-media{
  display:flex;
  justify-content:flex-end;
}
.media-frame{
  position:relative;
  width:100%;
  max-width: 360px;
  min-height: 225px;
  border-radius: 18px;
  overflow:hidden;
  background: linear-gradient(
    135deg,
    rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .25),
    rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .18)
  );
  border:1px solid rgba(255,255,255,.12);
  box-shadow: 0 16px 50px rgba(0,0,0,.28);
}
.media-overlay{
  position:relative;
  inset:0;
  padding: 18px;
  background: radial-gradient(circle at 20% 20%, rgba(255,255,255,.05), transparent 45%),
              radial-gradient(circle at 80% 80%, rgba(var(--accent-rgb, var(--accent-rgb-default, 240,195,60)), .12), transparent 50%),
              rgba(6,10,16,.72);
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
.media-note{
  display:flex;
  gap:18px;
  flex-wrap:wrap;
  align-items:flex-start;
  padding: 14px;
  border-radius: 14px;
  background: rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.08);
}
.badge-list{ display:flex; gap:8px; flex-wrap:wrap; }
</style>
