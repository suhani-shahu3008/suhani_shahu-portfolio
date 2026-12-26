import { useEffect, useRef, useState } from 'react'
import { A, img } from './anomalyData'
import './anomalySystem.css'
import './anomalyShowcase.css'

/* SECTION 08 · VR Experience & Interaction, in five parts: the hall, the interactions, the exhibits and environments, the refinement, the film.
   Every picture is an original render or a frame of the project's own walkthrough. What works in the build comes from the Unity project
   (EnvironmentButton, ReturnToObservatoryController); testing facts from PDF p27 and p30. */

/* a 4K render at 2880px, with a 1280px copy for phones. The browser never gets the small one on a large screen */
export const Render = ({ n, alt, small = true, ...rest }) => (
  <picture>
    {small && <source media="(max-width: 767px)" srcSet={img(`${n}-m`)} />}
    <img src={img(n)} alt={alt} width="1600" height="900" loading="lazy" decoding="async" {...rest} />
  </picture>
)

/* the five exhibits, all shown the same way. Which three have a 3D environment is said once, in the introduction above them */
const EXHIBITS = [
  ['Time / Temporal Anomalies', 'a tall clock mechanism inside pink rings'],
  ['Space & Cosmic Mysteries', 'a dark cracked sphere with rings around it'],
  ['Archaeological Mysteries', 'a stepped stone pyramid with light in its doorway'],
  ['Conspiracy / Secretive Claims', 'a dark tower with a small saucer beside it'],
  ['Unexplained Events', 'an airliner above a patch of moving sea'],
]
const WORLDS = [
  ['Egyptian Pyramid', 'Archaeological Mysteries', 'Three pyramids and the Sphinx under a restless night sky.', 'vx-pyramid', 'The three pyramids and the Sphinx at night, with three craft hovering above them'],
  ['Black Hole', 'Space & Cosmic Mysteries', 'Light bends around a glowing disk at the edge of the event horizon.', 'vx-blackhole', 'A black hole with a bright blue and violet disk, surrounded by planets and small galaxies'],
  ['UFO', 'Unexplained Events', 'An airliner over a calm sea, and a craft shining its beam on the water.', 'vx-ufo', 'A calm sea under the moon, an airliner on the left and a craft with its beam on the right'],
]
/* the two rounds (PDF p27 and p30). Round 2's 9.2 is printed in the PDF; Round 1's 8.5 is the mean of its five printed scores: 9, 9.5, 8, 8.5, 7.5 */
const TESTING = [
  ['Round 01', 'Low-fidelity testing', '8.5',
    [['Participants', 'Five'], ['Method', 'Moderated'], ['Prototype', 'Blender 3D environment'], ['Duration', '3–5 minutes']],
    'Pain points', [
      'Dark exterior overpowered the pink palette.',
      'Limited material and texture details.',
      'Weak lighting, shadows and depth.',
      'Missing exterior silhouettes and scenery.',
      'Unclear spatial layout and flow.',
    ]],
  ['Round 02', 'High-fidelity testing', '9.2',
    [['Participants', 'Five'], ['Method', 'Moderated and unmoderated'], ['Prototype', 'Blender 3D environment and Oculus VR environment'], ['Duration', '5–10 minutes']],
    'Key insights', [
      'Lotus-shaped architecture stood out.',
      'Pink exterior and black interior created a distinct identity.',
      'Improved lighting and details enhanced immersion.',
      'All three developed environments were appreciated.',
      'Overall VR experience received positive feedback.',
    ]],
]

const Overlay = ({ children }) => <svg className="ao-vx-mk" viewBox="0 0 1600 900" fill="none" aria-hidden="true">{children}</svg>
const Step = ({ n, t, d, children }) => (
  <li>
    <div className="ao-vx-step"><h3><span>{n}</span>{t}</h3><p>{d}</p><b>In the prototype</b></div>
    <div className="ao-wk-pic" data-cue="">{children}</div>
  </li>
)

/* The walkthrough starts muted, so it may start by itself: it runs while it is on screen and stops when it is not.
   The visitor turns its sound on in the player.
   Someone who pauses it stays in charge. With reduced motion it waits for a click. */
function Film() {
  const film = useRef(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const v = film.current
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let mine = false, stopped = false
    const onPause = () => { if (!mine && !v.ended && !v.seeking) stopped = true; mine = false }
    const onPlay = () => { stopped = false }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && v.paused && !stopped && !v.ended) v.play().catch(() => {})
      if (!e.isIntersecting && !v.paused) { mine = true; v.pause() }
    }, { threshold: 0.45 })
    v.addEventListener('pause', onPause); v.addEventListener('play', onPlay); io.observe(v)
    return () => { io.disconnect(); v.removeEventListener('pause', onPause); v.removeEventListener('play', onPlay) }
  }, [])
  return (
    <div className={`ao-ov-film__frame${playing ? ' is-playing' : ''}`}>
      <video ref={film} src={`${A}/media/vr-walkthrough.mp4`} poster={img('vx-poster')} preload="metadata" controls muted playsInline aria-label="VR walkthrough of The Anomaly Observatory" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
      <button type="button" className="ao-ov-film__play" onClick={() => film.current?.play()} aria-label="Play the VR walkthrough"><i /></button>
    </div>
  )
}

export default function AnomalyVR() {
  return (
    <section className="ao-sx ao-vx" id="ao-vr" aria-labelledby="ao-vx-h">
      {/* ============ the hall, edge to edge, with the section's title in it ============ */}
      <div className="ao-vx-open" data-open="">
        <div className="ao-wk-full"><Render n="vx-hall" alt="The central hall: the orb and its rings float over a lit platform, with exhibits in the arches behind it" /></div>
        <div className="ao-sx-g ao-wk-top">
          <p className="ao-sx-lb"><span>08</span>VR Experience &amp; Interaction</p>
          <h2 className="ao-sx-h1" id="ao-vx-h">Inside the Observatory</h2>
          <p className="ao-sx-p">The final experience runs on an Oculus Quest. You arrive in this hall, choose a mystery, step into its world and come back.</p>
        </div>
      </div>

      {/* ============ core interactions: the three in the prototype, on one line ============ */}
      <header className="ao-sx-g ao-sx-hd">
        <h2 className="ao-sx-h2">Core VR interactions</h2>
        <p className="ao-sx-p">Three interactions carry a whole visit, and all three work in the current prototype.</p>
      </header>
      <div className="ao-vx-path" data-path="">
        <ol>
          <Step n="1" t="Select" d="Point a controller at the exhibit you want. The pink outline is the design for its selected state.">
            <Render n="vx-select-a" alt="The Space & Cosmic Mysteries exhibit before it is selected" />
            {/* eager: it starts fully masked, and a browser does not fetch a lazy picture it cannot see */}
            <div className="ao-vx-on" data-on=""><Render n="vx-select-b" alt="The same exhibit selected, outlined in bright pink" loading="eager" fetchPriority="low" /></div>
            <Overlay>
              <defs><linearGradient id="ao-vx-ray" x1="470" y1="900" x2="742" y2="520" gradientUnits="userSpaceOnUse"><stop stopColor="#F5EDF5" stopOpacity="0" /><stop offset="1" stopColor="#F5EDF5" /></linearGradient></defs>
              <path className="ln" pathLength="1" d="M470 900 742 520" stroke="url(#ao-vx-ray)" strokeWidth="4" strokeLinecap="round" />
              <circle data-tip="" cx="742" cy="520" r="10" fill="#F5EDF5" />
            </Overlay>
          </Step>
          <Step n="2" t="Activate" d="The console beside the exhibit tells its story. Press Enter Environment and its world opens.">
            <Render n="vx-console" small={false} alt="The exhibit's console: a short text about black holes, an audio guide button and a pink Enter Environment button" />
            <Overlay><rect className="ln" pathLength="1" x="728" y="577" width="567" height="167" rx="4" stroke="#F5EDF5" strokeWidth="3" /></Overlay>
          </Step>
          <Step n="3" t="Navigate" d="Move through the Observatory, and return from any environment with this button, or with Menu or Y on the left controller.">
            <Render n="vx-return" small={false} alt="Inside the black hole environment, a pink Return to Observatory button floats in front of the visitor" />
            <Overlay><rect className="ln" pathLength="1" x="270" y="538" width="1062" height="296" rx="4" stroke="#F5EDF5" strokeWidth="3" /></Overlay>
          </Step>
        </ol>
        <i className="ao-vx-line" aria-hidden="true"><i data-line="" /></i>
      </div>

      {/* ============ five exhibits, three environments ============ */}
      <header className="ao-sx-g ao-sx-hd">
        <h2 className="ao-sx-h2">Five exhibits, three developed environments</h2>
        <p className="ao-sx-p">Five anomaly categories form the Observatory’s exhibit system, with three developed into fully immersive 3D environments for the prototype: Egyptian Pyramid, Black&nbsp;Hole and UFO.</p>
      </header>
      <ol className="ao-vx-five" data-five="">
        {EXHIBITS.map(([t, alt], i) => (
          <li key={t}>
            <div><img src={img(`vx-sil-${i + 1}`)} alt={`${t} exhibit: ${alt}`} width="1920" height="1080" loading="lazy" decoding="async" /></div>
            <h4>{t}</h4>
          </li>
        ))}
      </ol>
      <ul className="ao-vx-worlds">
        {WORLDS.map(([t, cat, d, n, alt]) => (
          <li key={t}>
            <div className="ao-sx-g ao-wk-cap"><h3>{t}</h3><h4>{cat}</h4><p>{d}</p></div>
            <div className="ao-wk-pic"><Render n={n} alt={alt} /></div>
          </li>
        ))}
      </ul>

      {/* ============ usability testing: the comparison, then one column for each round, under its own half of the picture ============ */}
      <header className="ao-sx-g ao-sx-hd">
        <h2 className="ao-sx-h2">Usability testing</h2>
        <p className="ao-sx-p">Drag to compare the low-poly model with the final hall.</p>
      </header>
      <div className="ao-vx-cmp" data-cmp="">
        <Render n="vx-high-in" alt="The final central hall, with dark vaults, pink light lines and the cracked orb" />
        <div className="ao-vx-cmp__low"><Render n="vx-low-in" alt="The same view as a plain grey low-poly model" /></div>
        <input type="range" min="0" max="100" defaultValue="50" aria-label="Compare the low-poly model with the final hall" onInput={(e) => e.currentTarget.parentElement.style.setProperty('--x', e.currentTarget.value)} />
        <span className="ao-vx-cmp__bar" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></svg></span>
        <b className="is-l">Low-poly</b><b className="is-r">Final</b>
      </div>
      <div className="ao-vx-test">
        {TESTING.map(([round, name, score, method, title, points]) => (
          <div key={round}>
            <header>
              <h3><span>{round}:</span> {name}</h3>
              <p><strong>{score}<span>/10</span></strong>Average participant rating</p>
            </header>
            <dl>{method.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <h4>{title}</h4>
            <ul>{points.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        ))}
      </div>

      {/* ============ the film ============ */}
      <header className="ao-sx-g ao-sx-hd">
        <h2 className="ao-sx-h2">The final VR walkthrough</h2>
        <p className="ao-sx-p">Under two minutes, from the entrance through all three environments and back outside. The film starts muted, so turn the sound on.</p>
      </header>
      <div className="ao-vx-film">
        <Film />
      </div>
    </section>
  )
}
