/* Two things every case study needs so that its animations start in time. Used once, in CaseStudy.jsx.
     measured   fonts and late content change the height of the page; the scroll positions are measured again then, once it is quiet, and only if the height really changed
     pictures   the browser fetches lazy pictures about one screen ahead, which is too late for a fast scroll; they are asked for two and a half screens ahead */
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function keepMeasured() {
  let height = document.body.offsetHeight, wait
  const ro = new ResizeObserver(() => { const h = document.body.offsetHeight; if (Math.abs(h - height) < 2) return; height = h; clearTimeout(wait); wait = setTimeout(() => ScrollTrigger.refresh(true), 160) })
  ro.observe(document.body)
  return () => { clearTimeout(wait); ro.disconnect() }
}

export function fetchAhead(root = document) {
  if (!('IntersectionObserver' in window) || navigator.connection?.saveData) return () => {}
  const io = new IntersectionObserver((seen) => seen.forEach(({ isIntersecting, target }) => { if (isIntersecting) { io.unobserve(target); target.loading = 'eager' } }), { rootMargin: '100% 0px 250% 0px' })
  root.querySelectorAll('img[loading="lazy"]').forEach((i) => io.observe(i))
  return () => io.disconnect()
}
