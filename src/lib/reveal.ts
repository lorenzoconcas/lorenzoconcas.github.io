import type { Directive } from 'vue'

// v-reveal: l'elemento entra quando lo si raggiunge scorrendo. Si nasconde solo ciò che è
// sotto lo schermo: quello che si vede già (anche senza JavaScript) non viene toccato.
let observer: IntersectionObserver | undefined
const hidden = new WeakSet<Element>()

function onIntersect(entries: IntersectionObserverEntry[]) {
  let order = 0
  for (const { target, isIntersecting, boundingClientRect } of entries) {
    const el = target as HTMLElement
    if (!hidden.has(el)) {
      if (!isIntersecting && boundingClientRect.top >= window.innerHeight) {
        hidden.add(el)
        el.style.opacity = '0'
      } else observer!.unobserve(el)
    } else if (isIntersecting) {
      observer!.unobserve(el)
      hidden.delete(el)
      el.style.opacity = ''
      // gli elementi che compaiono insieme entrano uno dopo l'altro
      el.animate(
        [
          { opacity: 0, translate: '0 24px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 600, delay: Math.min(order++, 5) * 80, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
      )
    }
  }
}

export const reveal: Directive<HTMLElement> = {
  mounted(el) {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    observer ??= new IntersectionObserver(onIntersect, { rootMargin: '0px 0px -40px 0px' })
    observer.observe(el)
  },
  unmounted: (el) => observer?.unobserve(el),
  getSSRProps: () => ({}),
}
