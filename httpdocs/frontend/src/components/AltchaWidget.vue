<template>
  <div class="altcha-container">
    <altcha-widget
      ref="altchaWidget"
      :challengeurl="challengeUrl"
      :hidefooter="hideFooter"
      :hidelogo="hideLogo"
      :style="{ '--altcha-color-text': textColor }"
      :lang="lang"
      :strings="widgetStrings"
      @statechange="handleStateChange"
      @verified="handleVerified"
      @error="handleError"
    ></altcha-widget>
    <div v-if="error" class="altcha-error" role="alert">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import 'altcha';

const props = defineProps({
  apiUrl: {
    type: String,
    default: '/api/challenge.php'
  },
  hideFooter: {
    type: Boolean,
    default: true
  },
  hideLogo: {
    type: Boolean,
    default: false
  },
  textColor: {
    type: String,
    default: '#ffffff'
  },
  lang: {
    type: String,
    default: 'en'
  }
});

const emit = defineEmits(['verified', 'error', 'statechange']);

const altchaWidget = ref(null);
const payload = ref(null);
const verified = ref(false);
const error = ref(null);
const challengeUrl = ref(props.apiUrl);

const failure = computed(() => props.lang === 'de'
  ? 'Der Spamschutz ist fehlgeschlagen. Versuche es erneut oder schreib mir direkt per E-Mail.'
  : 'The spam check failed. Please try again or email me directly.')

const widgetStrings = computed(() => {
  if (props.lang === 'de') {
    const aria = 'ALTCHA-Website (öffnet sich in einem neuen Fenster)';
    return JSON.stringify({
      ariaLinkLabel: aria,
      error: 'Verifizierung fehlgeschlagen. Bitte erneut versuchen.',
      expired: 'Verifizierung abgelaufen. Bitte erneut versuchen.',
      footer: `Geschützt von <a href="https://altcha.org" target="_blank" aria-label="${aria}">ALTCHA</a>`,
      label: 'Ich bin kein Roboter',
      verified: 'Verifiziert',
      verifying: 'Prüfung läuft…',
      waitAlert: 'Die Prüfung läuft. Bitte warte kurz.'
    });
  }
  return undefined;
});

/**
 * Handle state changes from ALTCHA widget
 */
function handleStateChange(event) {
  const state = event.detail?.state;
  emit('statechange', state);

  if (state !== 'verified') {
    verified.value = false
    payload.value = null
  }
  if (state === 'expired') {
    error.value = props.lang === 'de' ? 'Die Prüfung ist abgelaufen. Bitte wiederhole sie.' : 'The check expired. Please try again.'
  } else if (state === 'error') {
    error.value = failure.value;
  } else {
    error.value = null;
  }
}

/**
 * Handle successful verification
 */
function handleVerified(event) {
  payload.value = event.detail?.payload;
  verified.value = true;
  error.value = null;
  emit('verified', payload.value);
}

/**
 * Handle errors
 */
function handleError() {
  error.value = failure.value;
  emit('statechange', 'error')
  verified.value = false;
  payload.value = null;
  emit('error', error.value);
}

/**
 * Get the current payload (for form submission)
 */
function getPayload() {
  return payload.value;
}

/**
 * Check if verification is complete
 */
function isVerified() {
  return verified.value && payload.value !== null;
}

/**
 * Reset the widget
 */
function reset() {
  if (altchaWidget.value) {
    payload.value = null;
    verified.value = false;
    error.value = null;

    // Reset the web component
    try {
      altchaWidget.value.reset();
    } catch (e) {
      console.warn('Could not reset ALTCHA widget:', e);
    }
  }
}

// Expose methods to parent
defineExpose({
  getPayload,
  isVerified,
  reset
});


</script>

<style scoped>
.altcha-container {
  margin: 16px 0;
}

altcha-widget {
  display: block;
  width: 100%;
  max-width: 100%;
}

.altcha-error {
  margin-top: 8px;
  padding: 8px 12px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 6px;
  color: #ffb5b5;
  font-size: 14px;
}

/* Dark mode styling for ALTCHA */
:deep(altcha-widget) {
  --altcha-color-base: rgba(255, 255, 255, 0.06);
  --altcha-color-border: rgba(255, 255, 255, 0.12);
  --altcha-color-text: #ffffff;
  --altcha-max-width: 100%;
}

/* Hide built-in ALTCHA status/error messages; we show our own localized message */
:deep(altcha-widget [role="alert"]) { display: none !important; }
:deep(altcha-widget .altcha-error) { display: none !important; }
:deep(altcha-widget .altcha-status) { display: none !important; }
:deep(altcha-widget .altcha-message) { display: none !important; }
</style>
