<template>
  <section class="max-w-3xl mx-auto glass-card p-6 text-sm leading-6 text-zinc-200">
    <h1 class="text-white text-2xl font-semibold mb-4">{{ en ? 'Publisher information' : 'Impressum' }}</h1>
    <h2 class="text-white font-medium mt-6 mb-2">{{ en ? 'Provider under section 5 DDG' : 'Anbieter gemäß § 5 DDG' }}</h2>
    <address class="not-italic">
      Cedric Jon Arnhold<br>
      Yalova Str. 4<br>
      72108 Rottenburg<br>
      {{ en ? 'Germany' : 'Deutschland' }}<br>
      <a class="text-ice underline" href="tel:+4915785550053">+49 1578 5550053</a><br>
      <a class="text-ice underline" href="mailto:info@specialcode.de">info@specialcode.de</a>
    </address>
    <h2 class="text-white font-medium mt-6 mb-2">{{ en ? 'Editorial responsibility' : 'Redaktionelle Verantwortung' }}</h2>
    <p>{{ en ? 'Cedric Jon Arnhold at the address above is responsible for editorial content under section 18(2) MStV.' : 'Verantwortlich für redaktionelle Inhalte gemäß § 18 Abs. 2 MStV ist Cedric Jon Arnhold unter der oben genannten Anschrift.' }}</p>
    <h2 class="text-white font-medium mt-6 mb-2">Hosting</h2>
    <p>netcup GmbH, Emmy-Noether-Straße 10, 76131 Karlsruhe, {{ en ? 'Germany' : 'Deutschland' }}</p>
    <h2 class="text-white font-medium mt-6 mb-2">{{ en ? 'Content and source code' : 'Inhalte und Quellcode' }}</h2>
    <p>{{ en ? 'For questions about using my photographs or texts, please contact me. Statutory permissions and the applicable licences remain unaffected.' : 'Wenn du meine Fotos oder Texte verwenden möchtest, melde dich gern bei mir. Gesetzliche Nutzungsrechte und die jeweiligen Lizenzen bleiben unberührt.' }}</p>
    <a class="text-ice underline" href="https://github.com/Cedric-CJ/AboutMe" target="_blank" rel="noreferrer">{{ en ? 'Source code on GitHub' : 'Quellcode auf GitHub' }}</a>
    <p class="mt-6 text-xs text-zinc-300">{{ en ? 'Updated 17 December 2026' : 'Stand 17. Dezember 2026' }}</p>
  </section>
</template>
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const en = computed(() => route.name === 'en-publisher')
</script>
