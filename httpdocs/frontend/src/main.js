import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './main.css'

// Older versions persisted contact details across browser sessions.
try { localStorage.removeItem('contact_last_draft') } catch {}

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
