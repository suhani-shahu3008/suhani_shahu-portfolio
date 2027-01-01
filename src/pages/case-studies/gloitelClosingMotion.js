/* Motion for 05 and 06, tied to the normal scroll; nothing is pinned. The same moves as at the end of the other case studies.
     live  light and face come up, and the head turns to the visitor as it does in the hero (gloitelFace.js); then the words line by line, and the button last
     next  the light room and the picture settle into their place; then the words line by line, and the button last
   Reduced motion and data saver: the finished page, no motion. */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initGloitelFace } from './gloitelFace'

gsap.registerPlugin(ScrollTrigger)

const scrub = (trigger, start, end) => gsap.timeline({ defaults: { ease: 'none', duration: 1 }, scrollTrigger: { trigger, start, end, scrub: 0.3, invalidateOnRefresh: true } })
const scene = (build) => (root) => {
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return undefined
  const mm = gsap.matchMedia(root)
  mm.add({ wide: '(min-width: 821px)', phone: '(max-width: 820px)' }, ({ conditions: { phone } }) => build((s) => root.querySelector(s), phone))
  return () => mm.revert()
}
/* label, title, text and button, one after another; the lines of a title come up from under their own edge */
const say = (box, trigger, start) => {
  const [label, title, text, go] = box.children, soft = { y: 24, opacity: 0, clearProps: 'all' }
  const t = gsap.timeline({ defaults: { duration: 0.6, ease: 'power3.out' }, scrollTrigger: { trigger, start } }).from(label, soft, 0)
  t.fromTo(title.children, { y: 44, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }, { y: 0, opacity: 1, clipPath: 'inset(0% -4% -24% -4%)', duration: 0.75, stagger: 0.08, clearProps: 'all' }, 0.05)
  t.from(text, soft, 0.2).from(go, soft, 0.28)
}

export const initLiveMotion = scene(($, phone) => {
  const words = $('.gl-say'), root = words.parentNode, face = $('[data-face]')
  scrub(phone ? words : root, phone ? 'bottom 100%' : 'top 98%', phone ? 'bottom 60%' : 'top 46%')
    .fromTo($('.gl-light'), { opacity: 0.1 }, { opacity: 1, ease: 'sine.in' }, 0).fromTo(face, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'sine.inOut' }, 0)
  /* the dots are made ready shortly before they are needed; the head turns once, when it can be seen */
  let dots = null, turn = false
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    near.disconnect(); dots = initGloitelFace(root, face, face.querySelector('img')); dots.ready.then((ok) => { if (ok && turn) dots.form() })
  }, { rootMargin: '1400px 0px' })
  near.observe(root)
  ScrollTrigger.create({ trigger: phone ? words : root, start: phone ? 'bottom 92%' : 'top 76%', once: true, onEnter: () => { turn = true; dots?.form() } })
  say(words, words, phone ? 'top 100%' : 'top 94%')
  return () => { near.disconnect(); dots?.end() }
})

export const initNextMotion = scene(($, phone) => {
  const pic = $('[data-pic]'), words = $('.gn-say')
  scrub(pic, 'top bottom', phone ? 'top 58%' : 'top 42%')
    .fromTo($('[data-move]'), { xPercent: phone ? 0 : 7, scale: 1.09 }, { xPercent: 0, scale: 1, ease: 'sine.out' }, 0)
  say(words, phone ? words : pic, phone ? 'top 100%' : 'top 74%')
})
