import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Joshua Nweze — Full-stack Developer' } },
  {
    path: '/archive',
    name: 'archive',
    component: () => import('@/views/ArchiveView.vue'),
    meta: { title: 'Project Archive — Joshua Nweze' },
  },
  // Old standalone pages now live as sections on the home page.
  { path: '/experience', redirect: { path: '/', hash: '#experience' } },
  { path: '/projects', redirect: { path: '/', hash: '#projects' } },
  { path: '/certifications', redirect: { path: '/', hash: '#certs' } },
  { path: '/contact', redirect: '/' },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      // Smooth only when moving within the same page.
      const smooth = to.path === from.path && !reduceMotion()
      return { el: to.hash, behavior: smooth ? 'smooth' : 'auto' }
    }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title || 'Joshua Nweze'
})

export default router
