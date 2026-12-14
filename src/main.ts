import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router'
import './style.css'
import { reveal } from './lib/reveal'
import { pageTransitions } from './lib/pageTransitions'

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    // Cambiando pagina lo scorrimento è immediato, altrimenti si vedrebbe durante la transizione.
    scrollBehavior(to, from, saved) {
      const newPage = to.path !== from.path
      if (saved) return { ...saved, behavior: 'instant' }
      if (to.hash && !to.hash.startsWith('#privacy-'))
        return { el: to.hash, top: 80, behavior: newPage ? 'instant' : 'smooth' }
      if (newPage) return { top: 0, behavior: 'instant' }
    },
  },
  ({ app, router, isClient }) => {
    app.directive('reveal', reveal)
    if (isClient) pageTransitions(router)
  },
)
