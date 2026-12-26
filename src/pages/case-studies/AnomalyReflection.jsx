import { img } from './anomalyData'
import './anomalySystem.css'
import './anomalyReflection.css'

/* SECTION 11 · Reflections & Credits. One opening line, three findings (a headline at the left, its reason at column 8), the view back into the hall, then the credits.
   They come from the learnings, limitations and future scope on PDF p32, the interviews (p6, p9) and what changed between the two testing rounds (p27, p30).
   "Two wings": all five exhibits exist, but only the pyramids, the black hole and the sea have an environment; Time and Conspiracy do not.
   Tools: Blender (PDF p15, p27), Unity (the VR project itself, Unity 6 with XR Interaction Toolkit), Figma (the website file), Oculus Quest (p30).
   Acknowledgements: the interview and testing participants are the only contributors the project documents name, so they are thanked together and without their names.
   Picture: the render 13_Wing_To_Core, whole. */

const NOTES = [
  ['What I learned', 'Comfort became a design decision.', 'On a screen I think in width and height. Here depth, scale and movement mattered just as much, and so did the body in the headset: how far a neck turns, how soon eyes get tired.'],
  ['What shaped it', 'Testing turned the building pink.', 'Interviews asked for more than reading and watching, so five kinds of mystery each got a wing around one hall. Then the first testers found the black exterior too heavy. I made the outside pink, kept the black for the interior, and worked on light and materials.'],
  ['What I would explore next', 'Two wings still need a world.', 'Time and conspiracy have their exhibits, but no environment to step into yet. I would build both, add spatial sound and narration, and test with more people on more headsets.'],
]
const TOOLS = [['Blender', '3D environments and renders'], ['Unity', 'VR build'], ['Figma', 'Website design and prototype'], ['Oculus Quest', 'VR testing']]

export default function AnomalyReflection() {
  return (
    <section className="ao-sx ao-rc" id="ao-reflections" aria-labelledby="ao-rc-h">
      <div className="ao-sx-g ao-rc-top">
        <p className="ao-sx-lb"><span>11</span>Reflections &amp; Credits</p>
        <h2 className="ao-sx-h1" id="ao-rc-h">The Observatory took me from designing screens to&nbsp;designing a place you can stand&nbsp;inside.</h2>
      </div>

      <div className="ao-rc-notes">
        {NOTES.map(([k, t, p]) => (
          <div className="ao-sx-g" key={k}>
            <div><p className="ao-rc-k">{k}</p><h3>{t}</h3></div>
            <p>{p}</p>
          </div>
        ))}
      </div>

      <figure data-back="">
        <img src={img('rc-wing-1920')} srcSet={[960, 1920, 3840].map((w) => `${img(`rc-wing-${w}`)} ${w}w`).join(', ')} sizes="100vw" alt="Looking back from the wing of the pyramid exhibit, through its doorway, to the orb in the central hall" width="1920" height="1080" loading="lazy" decoding="async" />
      </figure>

      <div className="ao-sx-g ao-rc-cr">
        <h2>Credits</h2>
        <dl>
          <div><dt>Project</dt><dd>The Anomaly Observatory</dd></div>
          <div><dt>Designer</dt><dd>Suhani Shahu</dd></div>
          <div><dt>Project type</dt><dd>Immersive VR Experience / UX Design</dd></div>
          <div><dt>Tools &amp; software</dt><dd><ul>{TOOLS.map(([n, u]) => <li key={n}>{n}<span>{u}</span></li>)}</ul></dd></div>
          <div><dt>Acknowledgements</dt><dd>The 20 people I interviewed, and the participants of both usability testing rounds.</dd></div>
        </dl>
      </div>
    </section>
  )
}
