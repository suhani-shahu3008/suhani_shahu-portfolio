import { useLayoutEffect, useRef } from 'react'
import { head, route } from './bharatSanskritiLines'

/* The annotations of 03 and 04: a small point at the words, a fine gold line, a small arrowhead on the part that is named.
   Every line is measured from the page: a note says which part it means (`on`) and where on it (`to`, in % of that part), and the line is drawn again whenever the size of its scene changes.
     way    how the line runs: 'h' level, 'v' upright, 'hv' and 'vh' one corner, 'hvh' and 'vhv' a step
     side   where it starts: r l beside the name, t above it, b below the whole note
     mid    where the step stands: a share of the way to the part; without it, just outside the part
     lane   on small screens the notes stand below the picture, and their lines run up a margin on its left, each in its own lane */
export const STACK = '(max-width: 720px)'
const NS = 'http://www.w3.org/2000/svg'
const place = (el, scene) => { let x = 0, y = 0; for (let e = el; e && e !== scene; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop } return { x, y, w: el.offsetWidth, h: el.offsetHeight } }

const draw = (scene, svg) => {
  const stack = matchMedia(STACK).matches, size = Math.min(8, Math.max(6, scene.offsetWidth * 0.0044))
  scene.querySelectorAll('[data-mark]').forEach((note, i) => {
    svg.children[i].style.display = note.offsetParent ? '' : 'none'
    if (!note.offsetParent) return
    const how = { ...JSON.parse(note.dataset.mark), ...(stack && note.dataset.stack ? JSON.parse(note.dataset.stack) : {}) }
    const part = scene.querySelector(`[data-part="${how.on ?? 'pic'}"]`), name = note.querySelector('[data-from]') ?? note.querySelector('b')
    const a = place(name, scene), b = place(part, scene), whole = place(note, scene), off = 11
    let [x1, y1] = [b.x + (b.w * how.to[0]) / 100, b.y + (b.h * how.to[1]) / 100], way = how.way ?? 'hvh', points
    if (how.lane !== undefined && stack) { const x = whole.x + how.lane; points = [[x, a.y + a.h / 2], [x, y1], [x1, y1]] }
    else {
      const left = how.side === 'l', x0 = left ? a.x - off : a.x + a.w + off, y0 = a.y + a.h * 0.54, up = how.side === 'b' ? whole.y + whole.h + off : a.y - off
      if (way === 'hv' && x1 - x0 < 10) way = 'v' /* no room for the corner: straight up */
      if (way === 'hvh' && Math.abs(y1 - y0) < 9) way = 'h'
      if (way === 'h') points = [[x0, y0], [x1, y0]]
      else if (way === 'v') points = [[x1, up], [x1, y1]]
      else if (way === 'hv') points = [[x0, y0], [x1, y0], [x1, y1]]
      else if (way === 'vh') points = [[a.x + 4, up], [a.x + 4, y1], [x1, y1]]
      else if (way === 'vhv') { const y = up + (y1 - up) * (how.mid ?? 0.5); points = [[a.x + 4, up], [a.x + 4, y], [x1, y], [x1, y1]] }
      else { const edge = left ? b.x + b.w : b.x, x = how.mid === undefined ? edge + (left ? 1 : -1) * Math.min(16, Math.abs(edge - x0) / 2) : x0 + (edge - x0) * how.mid; points = [[x0, y0], [x, y0], [x, y1], [x1, y1]] }
    }
    const [line, end, dot] = svg.children[i].children
    const dots = scene.dataset.end === 'dot', [cx, cy] = dots ? points.at(-1) : points[0]
    line.setAttribute('d', route(points, 6)); end.setAttribute('d', dots ? '' : head(points, size)); dot.setAttribute('cx', cx); dot.setAttribute('cy', cy)
  })
}

/* data-end="dot": the line ends on its part in a small round point, as on the whole screen of 04, instead of an arrowhead */
export function Annotated({ className = '', children, ...rest }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const scene = ref.current, svg = scene.lastElementChild, make = (tag, set) => { const e = document.createElementNS(NS, tag); Object.entries(set).forEach(([k, v]) => e.setAttribute(k, v)); return e }
    scene.querySelectorAll('[data-mark]').forEach(() => { const g = make('g', {}); g.append(make('path', { pathLength: 1 }), make('path', {}), make('circle', { r: 1.9 })); svg.append(g) })
    const again = () => draw(scene, svg), ro = new ResizeObserver(again)
    again(); ro.observe(scene); scene.querySelectorAll('[data-mark], [data-part]').forEach((e) => ro.observe(e))
    return () => { ro.disconnect(); svg.replaceChildren() }
  }, [])
  return <div ref={ref} className={`bm-scene ${className}`} {...rest}>{children}<svg className="bm-lines" aria-hidden="true" /></div>
}

/* one note: its name, one or two sentences, and the way to the part it means */
export const Note = ({ name, at, stack, className = '', children }) => (
  <div className={`bm ${className}`} data-mark={JSON.stringify(at)} data-stack={stack ? JSON.stringify(stack) : undefined}><b>{name}</b><p>{children}</p></div>
)
