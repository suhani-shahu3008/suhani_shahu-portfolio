import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import Button from '../../components/Button'
import Drawing from './AbandonedGymDrawing'
import Part from './AbandonedGymPart'
import { initResearchMotion } from './abandonedGymResearchMotion'
import './abandonedGymResearch.css'

/* 03 · Research & spatial planning
     opening  the reference location: heading beside a small map, then the whole gym front, standing in the dark of the page while its lights come on
     1  site documentation: her photographs of the machines
     2  equipment research: one machine as photograph and as 3D model
     3  architectural & spatial planning: five drawings. Each has its heading first, with room around it, then a screen of its own for the drawing
        and a camera that goes over it. The next one only comes up once this one has left; nothing ever lies on top of anything else */
const img = (n) => `/case-studies/the-abandoned-gym/img/${n}.webp`
const sheet = (n, w) => img(`plans/${n}-${w}`)
const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData

const PHOTOS = [
  ['doc-cardio', 718, 'right', 'Cardio machines', 'An orange-walled corner of the gym with an elliptical, exercise bikes, a rowing machine and a stair climber'],
  ['doc-elliptical', 712, 'up', 'Elliptical trainers', 'A row of black elliptical trainers in front of a mirror'],
  ['doc-bench', 715, 'down', 'Benches and strength machines', 'A seated strength machine beside a flat bench press with a barbell'],
  ['doc-leg', 715, 'left', 'Leg and strength machines', 'Leg and strength machines on the dark gym floor under the lit gym sign'],
]
const SHEETS = [
  { n: 'zoning', k: 'Spatial Layout & Zoning Plan', h: 'Spatial Layout & Zoning Plan', p: 'Divides the gym into six functional training zones and maps machine placement, circulation paths, entry and exit routes, skylight and glazing.', alt: 'Floor plan of the gym with six colour-coded training zones, 32 numbered machines, entrances, circulation and escape routes, dimensions and a legend' },
  { n: 'ergonomics', k: 'Ergonomics & Human Scale Plan', h: 'Ergonomics & Human Scale Plan', p: 'Documents machine dimensions, operating clearances, walking routes, aisle widths and human positioning, to see how people move and use the equipment.', alt: 'Clearance plan of the gym, four drawings of people using machines, a section with human figures and walking-space widths' },
  { n: 'interior', k: 'Interior Architectural Plan', h: 'Interior Architectural Plan', p: 'An isometric cutaway of the gym as designed and after the flood, with its structure, equipment placement, wall finishes, glazing, skylight and floor levels.', alt: 'Isometric cutaway of the gym: the left half as designed, the right half after the flood with standing water, rust and creepers' },
  { n: 'section', k: 'Interior Elevations & Sections', h: 'Interior Elevations & Sections', p: 'Shows wall proportions, glazing, ceiling levels and structure, and how natural light enters through the glass roof and window wall.', alt: 'Long section and cross-section through the gym with levels, windows, glass rooflight, structure and a material key' },
  { n: 'exterior', k: 'Exterior Architectural Elevation', h: 'Exterior Architectural Elevation', p: 'Documents the street-facing façade and side profile, with the glazing, wall finishes, roofline, structural proportions and entrance placement.', alt: 'Front elevation and side elevation of the gym building with levels, dimensions and labelled materials' },
]

/* a sheet at full size: click to go closer, drag or scroll to move */
function Viewer({ item, onClose }) {
  const box = useRef(null), area = useRef(null), drag = useRef(null)
  const [near, setNear] = useState(() => innerWidth <= 900)
  useLayoutEffect(() => {
    const d = box.current
    d.showModal()
    return () => d.close()
  }, [])
  const go = (fx = 0.5, fy = 0.5) => {
    const next = !near
    setNear(next)
    if (next) requestAnimationFrame(() => { const a = area.current; a?.scrollTo((a.scrollWidth * fx) - a.clientWidth / 2, (a.scrollHeight * fy) - a.clientHeight / 2) })
  }
  const down = (e) => { if (e.pointerType !== 'mouse') return; const a = area.current; drag.current = { x: e.clientX, y: e.clientY, l: a.scrollLeft, t: a.scrollTop, moved: false }; a.setPointerCapture(e.pointerId) }
  const move = (e) => { const g = drag.current; if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (Math.hypot(dx, dy) > 4) g.moved = true; area.current.scrollTo(g.l - dx, g.t - dy) }
  const up = (e) => {
    const g = drag.current; drag.current = null
    if (!g || g.moved) return
    const r = area.current.querySelector('img').getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height
    if (fx >= 0 && fx <= 1 && fy >= 0 && fy <= 1) go(fx, fy)
  }
  return (
    <dialog className={`ag-view${near ? ' is-near' : ''}`} ref={box} onCancel={(e) => { e.preventDefault(); onClose() }} aria-label={item.k}>
      <div className="ag-view__bar">
        <p>{item.k}</p>
        <Button variant="secondary" size="sm" onClick={() => go()}>{near ? 'Fit to screen' : 'Actual size'}</Button>
        <Button variant="secondary" size="sm" onClick={onClose}>Close</Button>
      </div>
      <div className="ag-view__area" ref={area} tabIndex={0} role="group" aria-label="Drawing, scroll to move" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { drag.current = null }}>
        <img src={sheet(item.n, 4800)} width="4800" height="3200" alt={item.alt} draggable="false" />
      </div>
    </dialog>
  )
}

export default function AbandonedGymResearch() {
  const root = useRef(null)
  const [still] = useState(isStill)
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  useLayoutEffect(() => (still ? undefined : initResearchMotion(root.current)), [still])

  return (
    <section className={`ag-rs${still ? '' : ' is-live'}`} id="ag-research" aria-labelledby="ag-rs-h" ref={root}>
      {/* ============ reference location ============ */}
      <header className="ag-rs__top ag-row">
        <div className="ag-rs__say">
          <h2 className="ag-ov__k ag-rs__k" id="ag-rs-h"><span>03</span>Research &amp; spatial planning</h2>
          <h3 className="ag-ov__h" data-rise="">The equipment in this scene comes from <em>a&nbsp;real gym in Nagpur.</em></h3>
          <p className="ag-ov__p" data-rise="">Its machines were captured individually and became the basis for their 3D models.</p>
        </div>
        <figure className="ag-rs__map">
          <div className="ag-pic" data-map=""><img src={img('site-map-pin')} srcSet={`${img('site-map-pin-900')} 900w, ${img('site-map-pin')} 1468w`} sizes="(max-width: 700px) 92vw, 31vw" width="1468" height="1375" loading="lazy" decoding="async" alt="Satellite map of Wardhaman Nagar, Nagpur, with a red pin on PB Fitness Studio" /></div>
          <figcaption><span className="ag-ov__k">Location mapping</span>Wardhaman Nagar, Nagpur</figcaption>
        </figure>
      </header>
      <figure className="ag-front">
        <div className="ag-front__pic" data-front="">
          <img src={img('site-front-street')} srcSet={`${img('site-front-street-1600')} 1600w, ${img('site-front-street')} 3360w`} sizes="100vw" width="3360" height="2211" loading="lazy" decoding="async" alt="PB Fitness Studio at night, seen from the street: a tree above it, the lit sign, the orange upper floor and the ground floor behind its black gate" />
          {/* one shade per row of lights, clear in the finished state: sign, upper floor, list of classes, ground floor */}
          {[[21, 16], [35.5, 25.5], [58.5, 9], [65.5, 36]].map(([top, height]) => <i key={top} data-shade="" style={{ top: `${top}%`, height: `${height}%` }} />)}
        </div>
        <figcaption><span className="ag-ov__k">Reference location</span>PB Fitness Studio</figcaption>
      </figure>

      {/* ============ 1 · site documentation ============ */}
      <Part n={1} of={3} k="Site documentation" h={<>Photographed <em>on location</em></>} p="The machines selected for the project were documented through photographs taken at the reference location." />
      <div className="ag-photos">
        {PHOTOS.map(([n, h, side, cap, alt]) => (
          <figure key={n} data-open={side}>
            <div className="ag-pic"><img src={img(n)} srcSet={`${img(`${n}-1290`)} 1290w, ${img(n)} 2580w`} sizes="(max-width: 700px) 94vw, 47vw" width="2580" height={h * 2} loading="lazy" decoding="async" alt={alt} /></div>
            <figcaption>{cap}</figcaption>
          </figure>
        ))}
      </div>

      {/* ============ 2 · equipment research ============ */}
      <Part n={2} of={3} k="Equipment research" h={<>One machine, <em>captured and recreated</em></>} p="The photographs helped identify which machines to capture through 3D scanning and convert into digital models for the final gym." />
      <div className="ag-pair ag-pair--model">
        <figure style={{ '--r': 1290 / 719 }} data-open="right">
          <div className="ag-pic"><img src={img('doc-smith')} srcSet={`${img('doc-smith-1290')} 1290w, ${img('doc-smith')} 2580w`} sizes="(max-width: 700px) 94vw, 60vw" width="2580" height="1438" loading="lazy" decoding="async" alt="The gym's Smith machine with a lifting belt hanging from its bar, beside a rack of dumbbells" /></div>
          <figcaption><span className="ag-ov__k">Photograph</span>The Smith machine at the gym</figcaption>
        </figure>
        <figure style={{ '--r': 1 }} data-open="left">
          <div className="ag-pic ag-pic--light"><img src={img('smith-model')} width="1100" height="1512" loading="lazy" decoding="async" alt="The 3D model of the same Smith machine, with the lifting belt on its bar" /></div>
          <figcaption><span className="ag-ov__k">3D model</span>The same machine, recreated in Blender</figcaption>
        </figure>
      </div>

      {/* ============ 3 · the five drawings ============ */}
      <Part n={3} of={3} k="Architectural &amp; spatial planning" h={<>Five drawings, <em>one spatial reference</em></>} p="They keep the gym’s layout, proportions and functional organisation consistent during modelling." />
      {SHEETS.map((s) => (
        <article className="ag-dwg" data-sheet={s.n} key={s.n} aria-labelledby={`ag-dwg-${s.n}`}>
          <header className="ag-dwg__head ag-row">
            <h4 id={`ag-dwg-${s.n}`} data-rise="">{s.h}</h4>
            <div className="ag-dwg__say" data-rise="">
              <p className="ag-ov__p">{s.p}</p>
              <Button variant="secondary" size="md" onClick={() => setOpen(s)} aria-label={`Enlarge drawing: ${s.k}`}>Enlarge drawing</Button>
            </div>
          </header>
          <div className="ag-dwg__scene"><Drawing n={s.n} label={s.alt} still={still} /></div>
        </article>
      ))}
      {open && <Viewer item={open} onClose={close} />}
    </section>
  )
}
