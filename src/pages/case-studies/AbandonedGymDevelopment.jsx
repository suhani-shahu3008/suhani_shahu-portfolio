import { useLayoutEffect, useRef, useState } from 'react'
import Part from './AbandonedGymPart'
import { MACHINES } from './abandonedGymMachines'
import { initDevelopmentMotion } from './abandonedGymDevelopmentMotion'
import './abandonedGymDevelopment.css'

/* 04 · 3D & environmental development
     opening  all 32 finished machines, each on its own, straight on the page; row by row they come forward and turn to face the reader
     A  3D asset creation: photograph, wireframe, clay, final material
     B  environment modelling: the building opens into its five layers; low-poly stages; one view as model and as final
     C  materials and surfaces, each shot in the scene
     D  flooding and decay: the same camera before and after
     E  lighting: one camera, four layers of light; colours; a camera move
     F  environmental storytelling
   Plain vertical scroll: nothing is pinned, nothing lies on anything else, captions always stand under their picture.
   Wording and numbers from pages 6 and 7 of the project PDF and its breakdown boards. All pictures are her own renders and photographs. */
const dir = '/case-studies/the-abandoned-gym'
const src = (n) => `${dir}/img/dev/${n}.webp`
const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData

/* s: there is a 1000 px copy for small screens */
const Img = ({ n, w, h, alt, s, sizes = '100vw', ...rest }) => (
  <img src={src(n)} srcSet={s ? `${src(`${n}-s`)} 1000w, ${src(n)} ${w}w` : undefined} sizes={s ? sizes : undefined} width={w} height={h} alt={alt} loading="lazy" decoding="async" {...rest} />
)
const Cap = ({ k, children }) => <figcaption>{k && <span className="ag-ov__k">{k}</span>}{children}</figcaption>
/* a picture that opens from one side */
const Shot = ({ open, k, cap, className, ...img }) => (
  <figure className={className} data-open={open}>
    <div className="ag-dv__pic"><Img {...img} /></div>
    <Cap k={k}>{cap}</Cap>
  </figure>
)
/* a picture as wide as the page */
const Wide = ({ k, cap, kind = 'wide', ...img }) => (
  <figure className="ag-dv__wide" data-wide={kind}>
    <div className="ag-dv__pic"><Img s {...img} /></div>
    <Cap k={k}>{cap}</Cap>
  </figure>
)
/* one camera, two states, with the slider of the Observatory's usability testing: drag anywhere on the picture */
const Compare = ({ a, b, w, h, alt, light, className = '', children }) => (
  <figure className={`ag-dv__cmp ${className}`}>
    <div className={`ag-dv__pic${light ? ' is-light' : ''}`} data-compare="">
      <Img n={a} w={w} h={h} s={!light} sizes="94vw" alt="" /><Img n={b} w={w} h={h} s={!light} sizes="94vw" alt={alt} />
      <input type="range" min="0" max="100" defaultValue="50" aria-label="Drag to compare the two states" onInput={(e) => e.currentTarget.parentElement.style.setProperty('--x', `${e.currentTarget.value}%`)} />
      <span className="ag-dv__grip" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></svg></span>
    </div>
    {children}
  </figure>
)
const Chapter = ({ id, n, children, ...head }) => (
  <article className="ag-dv__ch" aria-labelledby={`ag-dv-${id}`} data-chapter={id}>
    <Part id={`ag-dv-${id}`} n={n} of={6} {...head} />
    {children}
  </article>
)

/* the exploded view, cut along its own layers: left, top and width in % of the whole drawing; to = how far it travels to close the building */
const LAYERS = [
  ['floor', 0, 70.886, 100, 1460, 736, -68.1, 'Floor slab', '24.7 × 15.7 m, rubber tiles', 80],
  ['walls', 0, 40.783, 100, 1460, 990, 0, 'Walls and pillars', '4 windows, 6 stone pillars', 56],
  ['ceiling', 2.534, 26.345, 94.932, 1386, 631, 68, 'Ceiling', '1.20 × 1.25 m panels, +6.00 m', 36],
  ['slab', 1.712, 6.962, 96.575, 1410, 759, 100.6, 'Roof slab', 'Hidden beams, slab +7.05 m', 18],
  ['sunroof', 28.904, 0, 42.192, 616, 323, 363, 'Glass sunroof', '18 glass panels, ridge +8.52 m', 2],
]
const LIGHT = [['Sunlight and sky', '#ffdfb6'], ['Volumetric haze', '#e9e2d2'], ['Cyan accents', '#76b3d4'], ['Amber accents', '#ffb361']]
const LEFT_BEHIND = [['Glass sunroof', '2 of 18 panels gone, 3 cracked'], ['Ceiling', '5 panels down, 3 hanging'], ['Rust', 'On 190 equipment materials'], ['Vegetation', 'Creepers enter through the roof']]

export default function AbandonedGymDevelopment() {
  const root = useRef(null)
  const [still] = useState(isStill)
  useLayoutEffect(() => (still ? undefined : initDevelopmentMotion(root.current)), [still])

  return (
    <section className="ag-dv" id="ag-development" aria-labelledby="ag-dv-h" ref={root}>
      <header className="ag-dv__top ag-row">
        <h2 className="ag-ov__k ag-dv__k" id="ag-dv-h"><span>04</span>3D &amp; environmental development</h2>
        <h3 className="ag-ov__h ag-dv__title" data-rise="">Every machine was built clean, <em>then left to the flood.</em></h3>
        <p className="ag-ov__p ag-dv__lead" data-rise="">Individual models were refined through wireframe, clay and final material, assembled into the gym, then transformed through flooding, decay and environmental detailing.</p>
      </header>
      <figure className="ag-dv__floor" data-floor="">
        <div className="ag-dv__all" role="img" aria-label="All 32 gym machines and accessories as finished 3D models, standing in four rows">
          {MACHINES.map(([n, w, h, x, y, s, px, py, ps]) => <span key={n} data-machine={n} style={{ '--x': `${x}%`, '--y': `${y}%`, '--w': `${s}%`, '--px': `${px}%`, '--py': `${py}%`, '--pw': `${ps}%` }}><img src={src(`machines/${n}`)} width={w} height={h} alt="" loading="lazy" decoding="async" /></span>)}
        </div>
        <Cap k="Gym machines and equipment">32 machines, each modelled as a separate asset</Cap>
      </figure>

      {/* ============ A · 3D asset creation ============ */}
      <Chapter id="assets" n={1} k="3D asset creation" h={<>From a photograph <em>to a finished machine</em></>} p="The machines were modelled individually in Blender using captured references, scans and manual modelling, with attention to form, structure and proportion.">
        <div className="ag-dv__pair">
          <Shot open="right" className="is-photo" n="ref-rack" s sizes="(max-width: 700px) 94vw, 60vw" w={2580} h={1412} alt="A loaded dumbbell rack in front of the mirrors at PB Fitness Studio" k="Reference photograph" cap="The dumbbell rack at the gym" />
          <Shot open="left" className="is-model" n="rack-model" w={648} h={600} alt="The finished 3D model of the same dumbbell rack, seen from above" k="3D model" cap="The same rack, modelled in Blender" />
        </div>
        <div className="ag-dv__three is-joined" data-steps="">
          {[['wire', 'Wireframe', 'Cable crossover, 25,588 faces'], ['clay', 'Clay', 'The same model, 42 objects'], ['final', 'Final material', '19 materials']].map(([v, k, cap]) => (
            <figure key={v} data-open="right">
              <div className="ag-dv__pic"><span className={`ag-dv__stage is-${v}`}><Img n={`crossover-${v}`} w={650} h={724} alt={`Cable crossover machine, ${k.toLowerCase()} view`} /></span></div>
              <Cap k={k}>{cap}</Cap>
            </figure>
          ))}
        </div>
      </Chapter>

      {/* ============ B · environment modelling ============ */}
      <Chapter id="environment" n={2} k="Environment modelling" h={<>A training hall <em>under a glass sunroof</em></>} p="Built in stages: the structure, glass sunroof, equipment, mirrors and surface finishes, then floodwater, decay, vegetation and lighting.">
        <div className="ag-dv__axo ag-row" data-axo="">
          <div className="ag-dv__house" role="img" aria-label="The gym building pulled apart into floor slab, walls and pillars, ceiling, roof slab and glass sunroof">
            {LAYERS.map(([n, x, y, w, pw, ph, to]) => <Img key={n} n={`axo-${n}`} w={pw} h={ph} alt="" data-to={to} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%` }} />)}
          </div>
          <dl className="ag-dv__parts">
            {[...LAYERS].reverse().map(([n, , , , , , , k, v, y]) => <div key={n} data-part={n} style={{ '--y': `${y}%` }}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
        <div className="ag-dv__three is-stages" data-steps="">
          <Shot open="right" n="stage-slab" w={1000} h={611} alt="Low-poly stage: the floor slab with the outline of the building" cap="Floor slab" />
          <Shot open="right" n="stage-walls" w={1000} h={611} alt="Low-poly stage: walls and pillars standing on the slab" cap="Walls and pillars" />
          <Shot open="right" n="stage-windows" w={1000} h={611} alt="Low-poly stage: the interior with pillars and window openings" cap="Window openings" />
        </div>
        <Compare a="entry-model" b="entry-final" w={1800} h={1100} alt="The gym from the entrance, half as an untextured grey model and half as the final abandoned environment, from the same camera">
          <figcaption className="is-split"><span><span className="ag-ov__k">Equipment stage</span>32 models placed</span><span><span className="ag-ov__k">Final</span>The same camera, abandoned</span></figcaption>
        </Compare>
      </Chapter>

      {/* ============ C · materials ============ */}
      <Chapter id="materials" n={3} k="Materials &amp; surface development" h={<>Every surface, <em>shot where it lives</em></>} p="Each material was examined in the context of the environment, to keep its appearance and weathering consistent.">
        <Wide n="mat-reflections" w={2560} h={1440} alt="Low view across the flooded gym: rusted machines, stone pillars and daylight mirrored in the water, dumbbells in front" k="Water reflections" cap="Floodwater captures surrounding equipment, broken structures and ambient light" />
        <div className="ag-dv__big">
          <Shot open="right" s sizes="66vw" n="mat-rust-water" w={1900} h={1069} alt="The rusted foot of a machine standing in shallow water beside a weight plate" k="Rust and water" cap="Rust-covered metal meets standing water, a layered, weathered surface" />
          <div>
            <Shot open="left" n="mat-cracks" w={1000} h={562} alt="Close view of cracks and brown stains on a plaster wall" cap="Cracks and dark stains on the wall" />
            <Shot open="left" n="mat-grime" w={1000} h={562} alt="The base of a wall covered in grime, with plaster pieces and roots on the floor" cap="Dirt and moisture along the wall base" />
          </div>
        </div>
        <div className="ag-dv__big is-flip">
          <Shot open="left" s sizes="66vw" n="mat-skylight" w={1900} h={1069} alt="Looking straight up at the cracked glass skylight, framed by creepers" k="Damaged skylight" cap="Broken and cracked panels expose the interior to natural light" />
          <div>
            <Shot open="right" n="mat-pillar" w={1000} h={562} alt="Looking up a dark stone pillar towards the skylight" cap="Weathered pillar, dark stone and grime" />
            <Shot open="right" n="mat-leaves" w={1000} h={562} alt="Creeper leaves hanging in warm light" cap="Creepers, translucent in the light" />
          </div>
        </div>
        <div className="ag-dv__three">
          <Shot open="up" n="mat-rubber" w={1000} h={562} alt="Dark rubber floor partly under water, with machines reflected in it" cap="Flooded rubber flooring" />
          <Shot open="up" n="mat-walnut" w={1000} h={562} alt="Dark walnut slats with visible grain" cap="Walnut slats" />
          <Shot open="up" n="mat-vinyl" w={1000} h={562} alt="Close view of a worn, textured vinyl gym pad" cap="Worn vinyl upholstery" />
        </div>
      </Chapter>

      {/* ============ D · flooding ============ */}
      <Chapter id="flooding" n={4} k="Flooding &amp; decay" h={<>The same room, <em>before and after the water</em></>} p="Matching camera views show the impact of standing water, rust, cracked glass, debris, vegetation and changing light.">
        <Compare a="windows-model" b="windows-final" w={1800} h={1100} alt="Two machines by the window wall, half as a clean grey model and half rusted, flooded and overgrown, from the same camera">
          <figcaption className="is-split"><span><span className="ag-ov__k">Finishes stage</span>Clean equipment and walls</span><span><span className="ag-ov__k">Final</span>The same camera, flooded</span></figcaption>
        </Compare>
        <div className="ag-dv__left">
          <Compare className="is-tall" light a="smith-new" b="smith-rust" w={1300} h={1560} alt="The Smith machine, half as the clean model and half rusted in the flooded gym">
            <Cap k="Smith machine">The same model, clean and after the flood</Cap>
          </Compare>
          <div>
            <dl className="ag-dv__facts">{LEFT_BEHIND.map(([k, v]) => <div key={k}><dt className="ag-ov__k">{k}</dt><dd>{v}</dd></div>)}</dl>
            <Shot open="left" s sizes="58vw" n="flood-above" w={1700} h={956} alt="The flooded gym from above: creepers hanging from the roof, broken panels, paper and rusted machines on the floor" cap="Debris and creepers from above" />
          </div>
        </div>
      </Chapter>

      {/* ============ E · lighting ============ */}
      <Chapter id="lighting" n={5} k="Lighting, camera &amp; atmosphere" h={<>Daylight and haze first, <em>then cyan and amber</em></>} p="Lighting was layered to build atmosphere and depth, beginning with natural sunlight through the glass sunroof.">
        <figure className="ag-dv__light" data-light="">
          <figcaption><ol>{LIGHT.map(([t, c]) => <li key={t} style={{ '--c': c }}>{t}</li>)}</ol></figcaption>
          <div className="ag-dv__pic" role="img" aria-label="One view of the flooded gym as its light is added in four layers: sunlight, haze, a cyan spotlight and amber light on the walnut wall">
            {[1, 2, 3, 4].map((i) => <Img key={i} s n={`light-${i}`} w={1920} h={1080} alt="" />)}
          </div>
        </figure>
        <div className="ag-dv__two">
          <Shot open="right" n="light-cyan" w={1500} h={844} alt="A dark corridor of the gym under a single cyan spotlight" k="Cool cyan" cap="Spotlights along the corridor" />
          <Shot open="left" n="light-amber" w={1500} h={844} alt="Amber light falling over rusted machines beside the window wall" k="Warm amber" cap="Highlights over the rusted machines" />
        </div>
        <div className="ag-dv__big is-clip">
          <figure>
            <div className="ag-dv__pic"><video data-clip="" src={still ? undefined : `${dir}/media/camera-move.mp4`} poster={src('camera-move')} width="1600" height="900" muted playsInline preload="none" aria-label="A slow camera move through the flooded gym, past pillars, creepers and rusted machines" /></div>
            <Cap k="Camera">A slow move across the hall</Cap>
          </figure>
          <ul className="ag-dv__notes"><li>15 mm ultra-wide for scale</li><li>Low eye heights let reflections lead</li><li>Clip moves are slow and eased</li></ul>
        </div>
      </Chapter>

      {/* ============ F · storytelling ============ */}
      <Chapter id="story" n={6} k="Environmental storytelling" h={<>Nothing jumps out.<br /><em>The gym was simply left.</em></>} p="Small visual details suggest the gym’s past without explicitly narrating it.">
        <div className="ag-dv__big">
          <Shot open="right" s sizes="66vw" n="story-belongings" w={1900} h={1330} alt="A medicine ball, a towel, a bottle and a wet training sheet on the flooded floor in front of the cardio machines" k="Left mid-workout" cap="A towel, a medicine ball, a bottle and a soaking training sheet" />
          <div>
            <Shot open="left" n="story-light" w={1000} h={700} alt="A ceiling light on the floor, its diffuser shattered, beside a bottle" cap="A fallen light, its diffuser shattered" />
            <Shot open="left" n="story-racks" w={1000} h={562} alt="Dumbbells and weight plates left on the wet floor in front of a full rack" cap="Weights that were never re-racked" />
          </div>
        </div>
        <Wide kind="hands" n="story-hands" w={2560} h={1440} alt="Two dark handprints on the inside of a fogged window" k="Handprints" cap="Inside the glass" />
      </Chapter>
    </section>
  )
}
