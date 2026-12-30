const legalPages = {
  'de-impressum': ['Impressum', 'Anbieter, Kontaktdaten und redaktionelle Verantwortung für Specialcode.de.'],
  'en-publisher': ['Legal notice', 'Provider, contact details and editorial responsibility for Specialcode.de.'],
  'de-datenschutz': ['Datenschutzerklärung', 'Wie ich Daten beim Besuch der Website und bei Kontaktanfragen verarbeite und welche Rechte du hast.'],
  'en-privacy': ['Privacy notice', 'How I handle your data when you browse the site or contact me, and how to exercise your rights.']
}

const pages = {
  'de-order': ['Interaktive Bestellprüfung', 'Prüfe eine Auftragsbestätigung aus meiner Bachelorarbeit. Ändere Stückzahl, Preis und Norm und bereite eine Rückfrage vor.'],
  'en-order': ['Interactive order check', 'Review a supplier confirmation from my thesis. Change the quantity, price and standard and draft a question.'],
  'de-home': ['Prozessautomatisierung mit Cedric Arnhold', 'Ich bin Cedric Arnhold. Ich helfe kleinen Betrieben herauszufinden, welche Arbeitsschritte sie automatisieren können. Du kannst mich auch zu IT-Sicherheit, Datenschutz und deiner Website fragen.'],
  'en-home': ['Process automation with Cedric Arnhold', 'I’m Cedric Arnhold. I help small businesses work out which tasks they could automate. You can also ask me about IT security, privacy and your website.'],
  'de-about': ['Über Cedric Arnhold', 'Ich arbeite als Fachinformatiker für Systemintegration an der Biobank Tübingen und habe Wirtschaftsinformatik an der HTW Berlin studiert.'],
  'en-about': ['About Cedric Arnhold', 'I work in IT systems integration at Biobank Tübingen and hold a degree in Business Informatics from HTW Berlin.'],
  'de-gallery': ['Fotogalerie', 'Acht interaktive Fotogalerien mit Reisebildern, Tieren und Mondaufnahmen.'],
  'en-gallery': ['Photo gallery', 'Explore eight interactive galleries of travel, wildlife and lunar photography.'],
  'de-blog': ['Aktuelles', 'Meine Fallanalyse zur Materialbeschaffung mit n8n und mein Heimserver mit Immich und wöchentlichen Sicherungen.'],
  'en-blog': ['Updates', 'My case study on material procurement in n8n and my home server with Immich and weekly backups.'],
  'de-projects': ['Projekte', 'Wie ich mit n8n einen Bestellprozess nachgebaut habe. Projekte zu RPA, Webentwicklung und IT.'],
  'en-projects': ['Projects', 'A purchasing workflow in n8n and projects in RPA, web development and IT.'],
}

export function updateMetadata(route, router) {
  const name = String(route.name)
  const lang = name.startsWith('en-') ? 'en' : 'de'
  document.documentElement.lang = lang
  const page = pages[name] || legalPages[name]
  document.title = page ? page[0] + ' · Specialcode.de' : 'Specialcode.de · Cedric Arnhold'
  document.querySelector('meta[name="description"]').content = page?.[1] || ''
  document.head.querySelectorAll('link[rel="canonical"],link[hreflang],meta[name="robots"]').forEach(el => el.remove())
  if (!page || legalPages[name]) {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.append(meta)
    return
  }
  for (const locale of [null, 'de', 'en']) {
    const link = document.createElement('link')
    link.rel = locale ? 'alternate' : 'canonical'
    if (locale) link.hreflang = locale
    const target = (locale || lang) + name.slice(2)
    link.href = 'https://specialcode.de' + router.resolve({ name: target }).path
    document.head.append(link)
  }
}
