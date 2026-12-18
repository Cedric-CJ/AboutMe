import { defineStore } from 'pinia'

export const defaultAccent = '#ff5353'
export const seasonalColors = { winter: '#a61715', halloween: '#ffac57', easter: '#91e6b2' }
export const swatches = [
  [defaultAccent, 'Rot', 'Red'], ['#f0c33c', 'Gelb', 'Yellow'],
  ['#45b945', 'Grün', 'Green'], ['#9f6ef5', 'Violett', 'Purple']
]

// The seasonal hue replaces its matching swatch. Keep explicit choices selectable.
export function accentOptions(seasonal, choice) {
  const match = { [seasonalColors.winter]: 0, [seasonalColors.halloween]: 1, [seasonalColors.easter]: 2 }
  return swatches.map(([color, de, en], index) => {
    const automatic = index === match[seasonal] && choice !== color
    return automatic ? ['auto', de, en, seasonal] : [color, de, en, color]
  })
}

// Small silhouettes remain legible at browser-tab size.
const iconDetails = {
  winter: '<path fill="#f54242" d="M10 19Q15-5 39 5L47 10 34 9 29 15Z"/><path stroke="white" stroke-width="5" stroke-linecap="round" d="M10 20L30 14"/><circle fill="white" cx="46" cy="10" r="4"/>',
  halloween: '<path fill="#f7efff" d="M10 23V12a10 10 0 0 1 20 0v11l-5-4-5 4-5-4Z"/><circle cx="16" cy="11" r="2"/><circle cx="24" cy="11" r="2"/>',
  easter: '<g fill="#fff5ec"><path stroke="#fff5ec" stroke-width="6" stroke-linecap="round" d="M17 15L12 4M23 15L28 4"/><ellipse cx="20" cy="18" rx="11" ry="8"/></g><circle cx="16" cy="17" r="2"/><circle cx="24" cy="17" r="2"/>'
}

function readAccent() {
  try {
    const saved = localStorage.getItem('accent')
    return swatches.some(([color]) => color === saved) ? saved : 'auto'
  } catch { return 'auto' }
}

export const useThemeStore = defineStore('theme', {
  state: () => ({
    accent: readAccent(),
    seasonalAccent: defaultAccent,
    motion: true
  }),
  getters: {
    activeAccent: state => state.accent === 'auto' ? state.seasonalAccent : state.accent
  },
  actions: {
    setAccent(color) {
      this.accent = color
      try {
        if (color === 'auto') localStorage.removeItem('accent')
        else localStorage.setItem('accent', color)
      } catch {}
    },
    applyAccent(season) {
      const resolved = this.activeAccent
      const contrast = resolved === seasonalColors.winter ? '#ffffff' : '#08141b'
      const root = document.documentElement
      root.style.setProperty('--accent', `0 0% 0%`) // not used directly in hsl
      root.style.setProperty('--primary', '240 100% 60%')
      root.style.setProperty('--accent-foreground', contrast === '#ffffff' ? '0 0% 100%' : '0 0% 0%')
      root.style.setProperty('--accent-text', contrast)
      // also expose raw color
      root.style.setProperty('--accent-raw', resolved)
      root.style.setProperty('--accent-label', resolved === seasonalColors.winter ? '#ffaaa5' : resolved)
      const icon = document.querySelector('link[rel="icon"]')
      if (icon) {
        const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#091827"/><path d="M41 52A21.5 21.5 0 1 1 41 12" fill="none" stroke="${resolved}" stroke-width="9" stroke-linecap="round"/><circle cx="53" cy="13" r="4.5" fill="${resolved}"/>${iconDetails[season] || ''}</svg>`
        icon.href = 'data:image/svg+xml,' + encodeURIComponent(mark)
      }
      // expose rgb for background tinting
      const c = resolved.replace('#','')
      const rr = parseInt(c.substring(0,2),16)
      const gg = parseInt(c.substring(2,4),16)
      const bb = parseInt(c.substring(4,6),16)
      root.style.setProperty('--accent-rgb', `${rr}, ${gg}, ${bb}`)

      // Update browser UI theme colors (create if missing)
      const updateOrCreateMeta = (name, content) => {
        let el = document.querySelector(`meta[name="${name}"]`)
        if (!el) {
          el = document.createElement('meta')
          el.setAttribute('name', name)
          document.head.appendChild(el)
        }
        el.setAttribute('content', content)
      }
      updateOrCreateMeta('theme-color', resolved)
      updateOrCreateMeta('msapplication-navbutton-color', resolved)
    },
    setMotion(v) { this.motion = v }
  }
})
