import { createRouter, createWebHistory } from 'vue-router'

import { updateMetadata } from './metadata'

const routes = [
  { path: '/', name: 'de-home', component: () => import('../pages/Home.vue') },
  { path: '/en', name: 'en-home', component: () => import('../pages/Home.vue') },
  { path: '/legal-gate', redirect: to => legalPaths.includes(to.query.target) ? to.query.target : '/impressum' },

  // German primary paths
  // Use ASCII primary path; keep umlaut as alias to avoid server issues on refresh
  { path: '/uebermich', name: 'de-about', component: () => import('../pages/About.vue'), alias: ['/übermich'] },
  { path: '/galerie', name: 'de-gallery', component: () => import('../pages/Gallery.vue'), alias: ['/gallerie'] },
  { path: '/blog/de', redirect: '/blog' },
  { path: '/blog', name: 'de-blog', component: () => import('../pages/Blog.vue') },
  { path: '/bestellpruefung', name: 'de-order', component: () => import('../pages/OrderCheck.vue') },
  { path: '/projekte', name: 'de-projects', component: () => import('../pages/Projects.vue') },
  { path: '/kontakt', name: 'de-contact', component: () => import('../pages/Contact.vue') },
  { path: '/leistungen', redirect: '/' },
  { path: '/impressum', name: 'de-impressum', component: () => import('../pages/Publisher.vue') },
  { path: '/datenschutz', name: 'de-datenschutz', component: () => import('../pages/Privacy.vue') },

  // English counterparts (mount minimal wrappers where applicable)
  { path: '/aboutme', name: 'en-about', component: () => import('../pages/About.vue') },
  { path: '/gallery', name: 'en-gallery', component: () => import('../pages/Gallery.vue') },
  { path: '/blog/eng', name: 'en-blog', component: () => import('../pages/Blog.vue') },
  { path: '/order-check', name: 'en-order', component: () => import('../pages/OrderCheck.vue') },
  { path: '/projects', name: 'en-projects', component: () => import('../pages/Projects.vue') },
  { path: '/contact', name: 'en-contact', component: () => import('../pages/Contact.vue') },
  { path: '/service', alias: '/services', redirect: '/en' },
  { path: '/privacy', name: 'en-privacy', component: () => import('../pages/Privacy.vue'), alias: ['/Privacy'] },
  { path: '/publisher', name: 'en-publisher', component: () => import('../pages/Publisher.vue') },

  // Unknown routes go to root, but valid subpages remain on refresh
  { path: '/:pathMatch(.*)*', redirect: '/' },
  ...(import.meta.env.DEV ? [{ path: '/test', name: 'test', component: () => import('../components/NorthernLights.vue') }] : []),
]

const router = createRouter({
  // Always use clean history; FTP uses .htaccess fallback and GH Pages uses 404.html
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash && document.getElementById(to.hash.slice(1))) return { el: to.hash, top: 80 }
    return { top: 0 }
  }
})

router.afterEach((to, from, failure) => {
  if (!failure) updateMetadata(to, router)
})

// Preserve old bookmarks. Legal information is always directly accessible.
const legalPaths = ['/impressum', '/datenschutz', '/privacy', '/publisher']
const contactRoutes = ['en-contact', 'de-contact']
router.beforeEach((to, from, next) => {
  try {
    // Turn contact routes into overlay instead of a standalone page
    if (contactRoutes.includes(to.name)) {
      const open = () => window.dispatchEvent(new CustomEvent('open_contact_overlay'))
      if (!from || !from.name) {
        router.isReady().then(open)
        return next({ path: to.name === 'en-contact' ? '/en' : '/', replace: true })
      }
      open()
      return next(false) // stay on current page, just open overlay
    }

  } catch (e) {}
  return next()
})

export default router
