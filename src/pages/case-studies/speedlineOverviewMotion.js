import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Measured on the 4096 × 2731 picture: the route drawn on the dashboard's fleet map, the right edge of the laptop where the line goes behind it, and the top of the laptop. */
const ROUTE = [[2534, 822], [2524, 845], [2521, 861], [2512, 871], [2490, 878], [2010, 1020]], EDGE = [2617, 838], TOP = 350, WIDE = 4096

/* a road with rounded corners through the given points */
function road(pts, r) {
  let d = `M${pts[0]}`
  for (let i = 1; i < pts.length - 1; i++) {
    const [p, c, n] = [pts[i - 1], pts[i], pts[i + 1]], a = Math.hypot(c[0] - p[0], c[1] - p[1]), b = Math.hypot(n[0] - c[0], n[1] - c[1]), k = Math.min(r, a / 2, b / 2)
    d += `L${c[0] + (p[0] - c[0]) * k / a},${c[1] + (p[1] - c[1]) * k / a}Q${c},${c[0] + (n[0] - c[0]) * k / b},${c[1] + (n[1] - c[1]) * k / b}`
  }
  return d + `L${pts.at(-1)}`
}

/* The line is laid out from the real positions of the stops and the picture, so it fits at every width. Scrolling drives it both ways; with reduced motion it is simply there. */
export function initSpeedlineOverview(root) {
  const q = (s) => root.querySelector(s), all = (s) => [...root.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const way = q('.sl-way'), picture = q('.sl-scene img'), stops = all('.sl-stop'), [plan, line, map] = all('.sl-way__line path'), head = q('.sl-way__line g'), dusk = q('.sl-scene__dusk')
  const at = { v: still ? 1 : 0 }
  let one = 1, two = 1, reached = [0, 0, 0]

  const lay = () => {
    const o = way.getBoundingClientRect(), s = picture.getBoundingClientRect(), k = s.width / WIDE, tall = innerWidth <= 900
    const on = (x, y) => [s.left - o.left + x * k, s.top - o.top + y * k]
    const [a, b, c] = stops.map((el) => { const m = el.querySelector('i').getBoundingClientRect(); return [m.left - o.left + m.width / 2, m.top - o.top + m.height / 2] })
    const edge = on(...EDGE), turn = on(0, TOP)[1] - 22, side = on(2900, 0)[0]
    const pts = tall ? [[-20, a[1]], a, c, [a[0], turn], [side, turn], [side, edge[1]], edge] : [[-20, a[1]], [b[0] - 64, a[1]], [b[0] - 64, b[1]], [c[0], b[1]], [c[0], edge[1]], edge]
    const d = road(pts, tall ? 14 : 18)
    plan.setAttribute('d', d); line.setAttribute('d', d); map.setAttribute('d', road(ROUTE.map((p) => on(...p)), 3)); map.style.strokeWidth = Math.max(1.8, 5.6 * k)
    one = line.getTotalLength(); two = map.getTotalLength()
    /* how far along the line each stop is */
    reached = [a, b, c].map((p) => { let best = 0, near = 1e9; for (let l = 0; l <= one; l += 4) { const t = line.getPointAtLength(l), e = Math.hypot(t.x - p[0], t.y - p[1]); if (e < near) { near = e; best = l } } return best })
    line.style.strokeDasharray = `${one} ${one + 40}`; map.style.strokeDasharray = `${two} ${two + 40}`
    draw()
  }
  const draw = () => {
    const gone = at.v * (one + two), outside = gone < one
    line.style.strokeDashoffset = Math.max(0, one - gone); map.style.strokeDashoffset = Math.min(two, Math.max(0, one + two - gone)); map.style.visibility = outside ? 'hidden' : ''
    stops.forEach((el, i) => el.classList.toggle('is-ahead', gone < reached[i] - 4))
    const p = outside ? line.getPointAtLength(gone) : map.getPointAtLength(gone - one)
    head.setAttribute('transform', `translate(${p.x} ${p.y})`); head.style.opacity = gone > 8 && at.v < 0.995 ? 1 : 0
    dusk.style.opacity = 0.66 * (1 - gsap.utils.clamp(0, 1, (gone - one * 0.72) / (one * 0.28 + two * 0.4)))
  }

  lay()
  const watch = new ResizeObserver(lay); watch.observe(way); picture.addEventListener('load', lay)
  const ctx = gsap.context(() => {
    if (still) return
    const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: 0.4 })
    gsap.to(at, { v: 1, ease: 'none', onUpdate: draw, scrollTrigger: { ...scrub(q('.sl-way__stops'), 'top 84%'), endTrigger: picture, end: '34% 62%' } })
    gsap.from('.sl-way__idea > *', { opacity: 0, y: 40, ease: 'none', stagger: 0.25, scrollTrigger: scrub(q('.sl-way__idea'), 'top 100%', 'top 80%') })
    /* the concept: the light comes on, the truck rolls to its place (it faces left), the photograph settles downwards, then a second line runs past the three parts */
    const list = q('.sl-concept__list'), parts = [...list.children], run = { v: 0 }
    const pass = () => { list.style.setProperty('--run', run.v); parts.forEach((el, i) => el.classList.toggle('is-ahead', run.v < i / 3)) }
    pass()
    for (const [name, from] of [['.sl-concept__truck', { xPercent: 6 }], ['.sl-concept__world', { yPercent: -6 }]]) {
      const frame = q(name)
      gsap.fromTo(frame.firstElementChild, { scale: 1.14, ...from }, { scale: 1, xPercent: 0, yPercent: 0, ease: 'none', scrollTrigger: scrub(frame, 'top 100%', 'top 30%') })
      gsap.fromTo(frame, { '--night': 0.6 }, { '--night': 0, ease: 'none', scrollTrigger: scrub(frame, 'top 98%', 'top 62%') })
    }
    gsap.to(run, { v: 1, ease: 'none', onUpdate: pass, scrollTrigger: scrub(list, 'top 100%', 'top 80%') })
    gsap.from(parts.flatMap((el) => [...el.querySelectorAll('h4, p')]), { opacity: 0.2, ease: 'none', stagger: 0.12, scrollTrigger: scrub(list, 'top 100%', 'top 80%') })
  }, root)
  return () => { ctx.revert(); watch.disconnect(); picture.removeEventListener('load', lay) }
}
