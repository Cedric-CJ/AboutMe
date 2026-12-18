<template>
  <section class="check">
    <RouterLink class="back" :to="en ? '/projects' : '/projekte'">← {{ t('Alle Projekte','All projects') }}</RouterLink>
    <header>
      <div>
        <p class="eyebrow">{{ t('Interaktive Bestellprüfung','Interactive order check') }}</p>
        <h1>{{ t('Würdest du das freigeben?', 'Would you approve this?') }}</h1>
        <p>{{ t('Die Werkstatt hat sechs Rohre bestellt. Vergleiche die Antwort des Lieferanten mit der Bestellung und entscheide, wie es weitergeht.', 'The workshop ordered six pipes. Compare the supplier’s reply with the order and decide what to do next.') }}</p>
      </div>
      <PipeBundle v-if="illustratedCount" class="illustration" :count="illustratedCount" />
    </header>

    <div class="cases" role="group" :aria-label="t('Testfall auswählen','Select a scenario')">
      <button v-for="(label, key) in cases" :key="key" :aria-pressed="scenario === key && !edited" @click="load(key)">{{ label }}</button>
    </div>

    <div class="sheet glass-card">
      <div class="item">
        <span class="number">01</span>
        <PipeBundle v-if="illustratedCount" class="mini" :count="illustratedCount" />
        <div><h2>{{ t('Edelstahlrohr','Stainless steel pipe') }}</h2>
          <p>{{ t('88,9 × 4 mm · Werkstoff 1.4571','88.9 × 4 mm · Grade 1.4571') }}</p>
        </div>
        <button class="reset" @click="load(scenario)">{{ t('↺ Zurücksetzen','↺ Reset') }}</button>
      </div>
      <div class="source">
        <h3>{{ t('Bestätigung im Wortlaut · Beispiel', 'Confirmation text · Example') }}</h3>
        <p>{{ t('„Wir bestätigen folgende Position.', '“We confirm the following item.') }}
          {{ t('Edelstahlrohr', 'Stainless steel pipe') }}<template v-if="form.standard.trim()">{{ t(' nach ', ' to ') }}<strong>{{ form.standard }}</strong></template>
          · {{ t('Menge', 'Quantity') }} <strong>{{ form.quantity.trim() || '…' }}</strong>
          · {{ t('Positionspreis','Line total') }} <strong>{{ display('price',form.price) }}</strong>.{{ t('“','”') }}</p>
      </div>

      <div class="comparison">
        <div class="row heading">
          <span>{{ t('Angabe','Field') }}</span><span>{{ t('Bestellung','Order') }}</span>
          <span>{{ failed ? t('Modellantwort','Model output') : t('Bestätigung','Confirmation') }}</span>
        </div>
        <div v-for="row in rows" :key="row.field" class="row" :class="{issue: row.status !== 'match'}">
          <label :for="row.field">{{ labels[row.field] }}</label>
          <span>{{ display(row.field, order[row.field]) }}</span>
          <div class="cell">
            <input :id="row.field" :value="row.raw" :readonly="failed" autocomplete="off"
              :maxlength="row.field === 'standard' ? 32 : 14"
              :inputmode="modes[row.field]" :aria-describedby="row.field+'-hint'"
              :aria-invalid="['invalid','missing'].includes(row.status)"
              @input="change(row.field, $event.target.value)">
            <small :id="row.field+'-hint'">{{ hint(row) }}</small>
          </div>
        </div>
      </div>
      <p class="note" v-if="failed">{{ t('Im fünften Test meiner Bachelorarbeit meldete das Modell 0 % Datenvollständigkeit. Die beiden Nullen bedeuteten, dass es die Werte nicht zuordnen konnte. Ein ausdrücklich bestätigter Preis von 0 € wäre dagegen ein konkreter Preis. Hier muss jemand die Antwort im Wortlaut prüfen.', 'In test five of my thesis, the model reported 0% completeness. Both zeros meant it could not identify the values. A price explicitly confirmed as €0 would be a real price. Someone needs to check the original reply here.') }}</p>
      <p class="note" v-else>{{ t('Ändere die Bestätigung direkt in den Feldern. Was passiert, wenn du den Preis löschst oder 0 einträgst?', 'Edit the confirmation fields. What happens when you clear the price or enter zero?') }}</p>
      <div class="decision" :class="{clear: !issues.length}">
        <div role="status"><h2>{{ verdict }}</h2>
          <p>{{ issues.length ? issues.map(row => labels[row.field]).join(' · ') : t('Alle drei Angaben stimmen überein.', 'All three fields match.') }}</p>
        </div>
        <button class="glass-btn px-4 py-3 rounded-xl" :disabled="recorded" @click="decide">
          {{ recorded ? t('✓ Festgehalten','✓ Recorded') : action }}
        </button>
      </div>
      <div v-if="recorded" class="result" role="status">
        <h3>{{ issues.length ? t('Entwurf für den Lieferanten','Draft for the supplier') : t('Prüfung abgeschlossen','Review complete') }}</h3>
        <p v-if="issues.length">{{ draft }}</p>
        <p v-else>{{ t('Im Betrieb könnte der Einkauf die Position jetzt an den Wareneingang übergeben.', 'Purchasing could now pass the item on to goods receiving.') }}</p>
      </div>
      <details v-if="log.length" class="history">
        <summary>{{ t('Prüfprotokoll','Review history') }} ({{ log.length }})</summary>
        <ol><li v-for="(entry,i) in log" :key="i">{{ i+1 }} · {{ entry }}</li></ol>
      </details>
      <p class="fine">{{ t('Simulation im Browser. Es wird nichts verschickt. Beim Verlassen der Demo wird das Protokoll gelöscht.', 'Local simulation. Nothing is sent. The history is cleared when you leave the demo.') }}</p>
    </div>
    <aside>
      <h2>{{ t('Was in der Werkstatt passieren könnte','What could happen in the workshop') }}</h2>
      <p>{{ t('Ein Rohr zu viel fällt spätestens beim Abladen auf. Dann ist es aber schon zugeschnitten und geliefert. In meiner Bachelorarbeit habe ich deshalb getestet, ob der Ablauf eine falsche Bestätigung rechtzeitig anhält. Im Test musste ein Mensch den Vorgang prüfen und hat die Bestätigung abgelehnt.', 'An extra pipe is easy to spot when unloading. By then it has already been cut and delivered. In my thesis I tested whether the workflow would stop an incorrect confirmation in time. A person reviewed and rejected it.') }}</p>
      <p class="fine">{{ t('Die Demo stellt Testfall 5 vereinfacht nach. Der Wortlaut und die 420 € auf der Bestellseite sind Beispielangaben. Die Modellantwort ist nachgestellt. Es läuft kein Sprachmodell.', 'A simplified replay of test five. The wording and the €420 on the order side are illustrative. The model response is simulated. No language model runs here.') }}</p>
      <a :href="thesis" target="_blank" rel="noopener noreferrer">{{ t('Zum Testprotokoll in der Bachelorarbeit (PDF, S. LXXXVI)', 'Read the thesis test log (PDF in German, p. LXXXVI)') }} ↗</a>
    </aside>
  </section>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PipeBundle from '../components/PipeBundle.vue'
import { thesis } from '../data/updates'
import { order, examples, inspect } from '../orderCheck'

const route = useRoute()
const en = computed(() => route.name === 'en-order')
const t = (de, english) => en.value ? english : de
const labels = computed(() => ({
  quantity:t('Stückzahl','Quantity'), price:t('Positionspreis (€)','Line total (€)'), standard:t('Norm','Standard')
}))
const modes = { quantity:'numeric', price:'decimal', standard:'text' }
const cases = computed(() => ({
  extra:t('Ein Rohr zu viel','Extra pipe'), unclear:t('Zweimal null','Two zeros'),
  missing:t('Norm fehlt','Missing standard'), match:t('Alles korrekt','All correct')
}))
const form = ref({})
const scenario = ref('')
const recorded = ref(false)
const edited = ref(false)
const log = ref([])
const failed = computed(() => scenario.value === 'unclear')
const rows = computed(() => inspect(form.value, failed.value))
const issues = computed(() => rows.value.filter(r => r.status !== 'match'))
const illustratedCount = computed(() => /^[1-7]$/.test(form.value.quantity.trim()) ? Number(form.value.quantity) : 0)
const verdict = computed(() => {
  if (failed.value) return t('Auswertung unklar','Unclear extraction')
  if (!issues.value.length) return t('Bereit zur Freigabe','Ready for approval')
  return issues.value.length === 1 ? t('Eine Angabe prüfen','Check one field') : t('Mehrere Angaben prüfen','Check several fields')
})
const action = computed(() => issues.value.length ? t('Rückfrage vorbereiten','Draft a question') : t('Als geprüft markieren','Mark as reviewed'))

function load(key) {
  scenario.value = key
  edited.value = false
  form.value = { ...examples[key] }
  if (en.value) form.value.price = form.value.price.replace(',', '.')
  recorded.value = false
}
watch(en, () => { log.value = []; load('extra') }, { immediate:true })
function change(field, value) {
  form.value[field] = value
  recorded.value = false
  edited.value = true
}
function display(field, raw) {
  if (!raw.trim()) return '…'
  return field === 'price' ? t(raw + '\u00a0€', '€' + raw.replace(',', '.')) : raw
}
function hint({ field, status }) {
  if (status === 'invalid') return field === 'price' ? t('Betrag mit bis zu 2 Nachkommastellen','Amount with up to 2 decimals') : t('1 bis 9999 Stück','1 to 9999 units')
  return {
    match:t('✓ Stimmt','✓ Match'), unknown:t('? Unklar','? Unclear'),
    different:t('≠ Abweichung','≠ Different'), missing:t('! Fehlt','! Missing')
  }[status]
}
const draft = computed(() => {
  const details = issues.value.map(({ field }) => {
    const expected = display(field, order[field])
    const actual = display(field, form.value[field])
    const name = field === 'price' ? t('Positionspreis','Line total') : labels.value[field]
    return name + ' · ' + t('Bestellt','Ordered') + ' ' + expected + ' · ' +
      (actual === '…' ? t('Angabe fehlt in der Bestätigung', 'Missing from the confirmation') : t('Bestätigt ', 'Confirmed ') + actual)
  })
  if (failed.value) return t('Guten Tag, wir haben sechs Edelstahlrohre bestellt. In Ihrer Bestätigung stehen sieben Rohre für 420 €. Können Sie uns die Menge und den Gesamtpreis für sechs Rohre noch einmal bestätigen?', 'Hello, we ordered six stainless steel pipes. Your confirmation lists seven for €420. Could you confirm the quantity and line total for six pipes?')
  return t('Guten Tag, bitte prüfen Sie die Angaben zu den Edelstahlrohren.', 'Hello, please check the details for the stainless steel pipes.') + '\n\n' + details.join('\n') + '\n\n' + t('Können Sie uns eine korrigierte Bestätigung schicken? Vielen Dank!', 'Could you send us a corrected confirmation? Thank you!')
})
function decide() {
  recorded.value = true
  const summary = rows.value.map(row => labels.value[row.field] + ' ' + display(row.field,row.raw) + ' (' + hint(row) + ')')
  log.value.push([issues.value.length ? t('Rückfrage vorbereitet','Question drafted') : t('Geprüft','Reviewed'), ...summary].join(' · '))
}
</script>
<style scoped>
.check { max-width:860px; margin:2rem auto; color:#e7f0fa; --bright:var(--accent-label,var(--accent-raw)); overflow-wrap:anywhere }
header,.item,.decision,.cases { display:flex; align-items:center; gap:1rem }
header { margin:1.75rem 0 1.4rem; justify-content:space-between }
.mini { display:none }
.illustration { width:20%; flex:none; filter:drop-shadow(0 10px 12px #0006) }
h1,h2 { color:white; font-weight:750; line-height:1.2 }
h1 { font-size:clamp(1.75rem,4vw,2.55rem); margin:.4rem 0 .7rem; letter-spacing:-.03em }
h2 { font-size:1.13rem }
.eyebrow,h3 { font-size:.75rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--bright) }
p { color:#ceddea; line-height:1.55 }
a,.reset { font-size:.92rem; color:#dae8f5 }
a:hover,.reset:hover { text-decoration:underline }
.cases { flex-wrap:wrap; gap:.55rem; margin-bottom:1rem }
.cases button,.number { padding:.65rem 1rem; border-radius:1rem; border:1px solid #ffffff20; background:#0f2235; font-weight:600; font-size:.9rem }
.cases [aria-pressed=true],.number { border-color:var(--bright); background:rgba(var(--accent-rgb),.19); color:white }
.cases button:hover { border-color:var(--bright) }
.sheet { padding:clamp(.9rem,3vw,1.8rem); background:linear-gradient(145deg,#102537f7,#0b1725f7); border-radius:1.6rem; border:1px solid #ffffff25 }
.item { flex-wrap:wrap; gap:.75rem }
.item p,.decision p { font-size:.9rem; margin-top:.2rem }
.reset { margin-left:auto; padding:.45rem 0 }
.number { font-variant-numeric:tabular-nums; color:var(--bright); padding:.65rem .8rem }
.source,.result { margin:1rem 0; border-radius:1rem; padding:1rem; background:#020b155c; border:1px solid #ffffff15 }
.source p,.result p { margin-top:.35rem; white-space:pre-line }
strong { color:white }
.row { display:grid; grid-template-columns:1fr 1fr 1.1fr; gap:1rem; align-items:baseline; padding:.65rem .45rem; border-bottom:1px solid #ffffff1a; font-variant-numeric:tabular-nums }
.row.heading { color:#bcd1e2; font-size:.85rem; font-weight:600 }
.cell { min-width:0 }
input { width:100%; min-width:0; border-radius:.65rem; background:#091724; color:white; border:1px solid #ffffff35; padding:.55rem .7rem; font-size:1rem }
input:read-only { background:transparent }
:is(input,button,a,summary):focus-visible { outline:2px solid white; outline-offset:3px }
small { display:block; font-size:.79rem; margin-top:.2rem; color:#bdcfdd }
.issue input { background:#ffc25b12; border-color:#ffcb77 }
.issue small,.decision h2 { color:#ffcd83 }
.note { margin:1rem 0; font-size:.9rem }
.decision { background:#fcb53b0c; border:1px solid #fcb53b50; border-radius:1rem; padding:1rem; justify-content:space-between; flex-wrap:wrap }
.clear { background:#42eab212; border-color:#42eab250 }
.clear h2 { color:#81edbf }
.decision button { font-weight:700 }
.decision button:disabled { cursor:default; opacity:.8 }
.history { margin-top:1rem; font-size:.9rem }
summary { cursor:pointer }
li { margin:.5rem 0; color:#c6d9eb }
.fine { margin-top:1rem; font-size:.83rem; color:#b6cadb }
aside { padding:2rem .5rem 0 }
aside p { margin:.7rem 0 }
aside a { text-decoration:underline; text-underline-offset:3px }
@media(max-width:620px) {
  .check { margin-top:0 }
  .mini { display:block; width:clamp(54px,16vw,80px) }
  .illustration,.heading span:first-child,.number { display:none }
  .cases { display:grid; grid-template-columns:1fr 1fr }
  .cases button { padding:.65rem .3rem; height:100% }
  .row { grid-template-columns: .9fr 1.1fr; gap:.25rem .4rem; padding:.6rem 0 }
  .row label { grid-column:1/-1; color:#ccdaea; font-size:.88rem }
  .row span { font-size:.91rem }
  .reset { font-size:.85rem; margin-left:0 }
  .item { gap:.45rem }
  .item div { flex:1 1 155px }
  .decision button { width:100% }
  input { padding:.55rem .35rem }
}
</style>
