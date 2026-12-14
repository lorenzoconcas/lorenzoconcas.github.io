import { nextTick } from 'vue'
import { START_LOCATION, type Router } from 'vue-router'

// Passaggio animato tra le pagine con le View Transitions; senza supporto si cambia pagina come sempre.
export function pageTransitions(router: Router) {
  // Se il browser ha già animato da sé (es. swipe indietro su iPhone) non si anima due volte.
  let browserAnimated = false
  window.addEventListener(
    'popstate',
    (e) => (browserAnimated = !!(e as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition),
  )

  let done: (() => void) | undefined
  const finish = () => {
    const resolve = done
    done = undefined
    // si aspetta che la nuova pagina sia disegnata e che lo scorrimento sia applicato
    if (resolve) nextTick(() => setTimeout(resolve))
  }
  router.afterEach(() => {
    browserAnimated = false
    finish()
  })
  router.onError(finish)

  router.beforeResolve((to, from) => {
    if (from === START_LOCATION || to.path === from.path || browserAnimated) return
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return new Promise<void>((proceed) => {
      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            done = resolve
            proceed()
          }),
      )
    })
  })
}
