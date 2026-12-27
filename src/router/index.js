import { createRouter, createWebHistory } from 'vue-router'
import { pages } from '@/data/pages'
import HomeView from '@/views/HomeView.vue'

const views = {
  home: HomeView,
  about: () => import('@/views/AboutView.vue'),
  services: () => import('@/views/ServicesView.vue'),
  projects: () => import('@/views/ProjectsView.vue'),
  contact: () => import('@/views/ContactView.vue'),
  privacy: () => import('@/views/PrivacyView.vue'),
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...pages.map(({ name, path, title, description }) => ({
      name,
      path,
      component: views[name],
      meta: { title, description },
    })),
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Page not found | Moegsien Projects', description: '' },
    },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 88 }
    if (to.path !== from.path) return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title
  const set = (selector, value) => document.querySelector(selector)?.setAttribute('content', value)
  set('meta[name="description"]', to.meta.description)
  set('meta[property="og:title"]', to.meta.title)
  set('meta[property="og:description"]', to.meta.description)
})

export default router
