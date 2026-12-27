// Fades page content in as it scrolls into view. Does nothing when the visitor has asked
// for reduced motion or the browser has no IntersectionObserver, so content is never hidden.
import { nextTick } from 'vue'

const SELECTOR = [
  'main section .shell > :not(ul):not(dl)',
  'main section ul > li',
  'main section dl > div',
].join(',')

export function initReveal(router) {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
  )

  const scan = () => {
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (el.dataset.reveal || el.classList.contains('sr-only') || el.closest('dialog, nav, footer')) return
      el.dataset.reveal = '1'
      const position = [...el.parentElement.children].indexOf(el)
      el.style.setProperty('--d', `${(position % 4) * 80}ms`)
      el.classList.add('reveal')
      observer.observe(el)
    })
  }

  router.afterEach(() => nextTick(() => requestAnimationFrame(scan)))
}
