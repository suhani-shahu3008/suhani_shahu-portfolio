/* SECTION 03 · Research & Discovery. One walk through the Observatory, four rooms:
     the night sea  · opening on the Unexplained Events environment, then the survey on one glass console: three graphs on the same two column lines
     the wall       · three competitors, shown with their own logos and official pictures (credited)
     from above     · affinity map: 20 observations, five colour-coded groups of four, on glass
     the corridor   · persona photo and card, empathy lines, and one line that runs on into her journey
     outside again  · the problem beside the whole Observatory, then five How might we questions
   Every block sits on the page's 12 columns; nothing hangs outside the side margins.
   All data is from UEDP-5 Assignment 4 via anomalyData.js; observations and questions are verbatim.
   The markup holds the finished state with the real values; anomalyResearchMotion.js only animates towards it. */
import { CATEGORIES, COMP, DISCOVER, AFFINITY, PERSONA, EMPATHY, JOURNEY, HMW, img } from './anomalyData'
import './anomalyResearch.css'

const M = ({ t, h }) => { const i = t.indexOf(h); return i < 0 ? t : <>{t.slice(0, i)}<mark>{h}</mark>{t.slice(i + h.length)}</> }
const N = ({ v }) => <><span data-n={v}>{v}</span>%</>

const R = 80, W = 24, C = 2 * Math.PI * R, GAP = 2.4 // doughnut
const DISC = [...DISCOVER].sort((a, b) => b[1] - a[1])
const VB = 7 // px of bar height per 1%
const SHORT = ['Time', 'Archaeo\u00ADlogical', 'Space', 'Conspiracy', 'Unex\u00ADplained'] // phones only: five labels in one row

const FACTS = [
  ['Interviews', '20 people, through informal gossip and anomaly discussions we called Gossomaly Sessions.'],
  ['Questionnaire', '13 questions, introduced naturally through casual conversation.'],
  ['Secondary research', '6 articles and 3 VR case studies.'],
]
/* official material: Excurio's Horizon of Khufu page · UCL SpaceLab team's guide · TimeLab's Steam page (VR-Dynamix) */
const RIVALS = [
  { n: 'Horizon of Khufu', pic: 'comp-khufu', logo: 'logo-khufu', la: 'Horizon of Khufu logo', alt: 'A torch-lit stone passage leading to the embalming ceremony in Horizon of Khufu', by: '© Excurio', c: 1, pos: '50% 50%' },
  { n: 'UCL SpaceLab', pic: 'comp-spacelab', logo: 'logo-ucl', la: 'UCL Digital Outreach logo', alt: 'The black hole viewing deck inside UCL SpaceLab', by: 'UCL Digital Outreach', c: 2, pos: '50% 50%' },
  { n: 'TimeLab', pic: 'comp-timelab', logo: 'logo-timelab', la: 'TimeLab logo', alt: 'The time machine in TimeLab, set to the first moon landing', by: 'VR-Dynamix, Steam', c: 3, pos: '46% 50%' },
]
const CLUSTER = { 'Visualization & Accessibility': 'Visualisation & Accessibility' } // heading spelling from the brief
const CARD = [['Goal', PERSONA[1][1][2]], ['Need', PERSONA[3][1][3]], ['Pain point', PERSONA[0][1][4]]]
const EMP = [['Says', EMPATHY[0][1][3]], ['Thinks', EMPATHY[1][1][1]], ['Feels', EMPATHY[2][1][2]], ['Does', EMPATHY[3][1][3]]]
const HI = ['actively explore', 'difficult to visualize', 'make sense of mysterious cases', 'form their own interpretations', 'sustain users’ curiosity']

/* journey line: three levels taken from the emotion word at each stage, not a measurement */
const LV = [0, 0, 0.55, 0, 1, 0], JH = 166, JT = 44
const PT = LV.map((l, i) => [i * 100, JT + l * 84])
const LINE = `M${PT[0]}` + PT.slice(1).map((p, i) => `C${p[0] - 50} ${PT[i][1]} ${p[0] - 50} ${p[1]} ${p}`).join('') + `L600 ${PT[5][1]}`

export default function AnomalyResearch() {
  return (
    <section className="ao-rs" id="ao-research" aria-labelledby="ao-rs-h">
      {/* ============ the opening: same order as Section 02 (label, title, picture) ============ */}
      <div className="ao-rs-hall" data-hall="">
        <div className="ao-rs-g"><p className="ao-rs-lb"><span>03</span> Research &amp; discovery</p></div>
        <div className="ao-rs-g ao-rs-hall__tx">
          <h2 id="ao-rs-h" className="ao-rs-h1">Twenty people told us what keeps them curious, and <mark>what holds them back.</mark></h2>
          <dl className="ao-rs-facts">{FACTS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </div>
        <div className="ao-rs-hall__pic" data-hall-pic=""><img src={img('env-sea')} width="2560" height="1440" alt="The Unexplained Events environment: an aircraft crossing a moonlit sea while a UFO casts beams onto the water" /></div>
      </div>

      <div className="ao-rs-data">
        <div className="ao-rs-desk" data-desk="">
          <div className="ao-rs-glass ao-rs-console" data-console="">
            <figure className="ao-rs-vr" data-chart="">
              <figcaption className="ao-rs-q">Have users experienced VR before?</figcaption>
              <div className="ao-rs-vr__in">
                <div className="ao-rs-dn" role="img" aria-label="80% yes, 20% no">
                  <svg viewBox={`0 0 ${2 * R + W} ${2 * R + W}`} aria-hidden="true">
                    <defs><linearGradient id="ao-rs-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdeef6" /><stop offset=".45" stopColor="#F3BDDC" /><stop offset="1" stopColor="#c98fb1" /></linearGradient></defs>
                    <g strokeWidth={W} fill="none">
                      <circle data-arc="20" cx={R + W / 2} cy={R + W / 2} r={R} stroke="#74516F" strokeDasharray={`${C * 0.2 - GAP} ${C}`} strokeDashoffset={-C * 0.8 - GAP / 2} />
                      <circle data-arc="80" cx={R + W / 2} cy={R + W / 2} r={R} stroke="url(#ao-rs-metal)" strokeDasharray={`${C * 0.8 - GAP} ${C}`} strokeDashoffset={-GAP / 2} />
                    </g>
                  </svg>
                  <p className="ao-rs-dn__v"><N v={80} /></p>
                </div>
                <ul className="ao-rs-key"><li><i />Yes <b><N v={80} /></b></li><li><i />No <b><N v={20} /></b></li></ul>
              </div>
            </figure>
            <figure className="ao-rs-hb" data-chart="">
              <figcaption><span className="ao-rs-q">Where do users discover mysterious content?</span><span className="ao-rs-nt">People could name more than one</span></figcaption>
              <ul>{DISC.map(([k, v], i) => <li key={k} className={i ? undefined : 'is-top'}><span>{k}</span><u><i data-g="x" style={{ width: `${v}%` }} /></u><b><N v={v} /></b></li>)}</ul>
            </figure>
            <figure className="ao-rs-vb" data-chart="">
              <figcaption><span className="ao-rs-q">Which case categories interest users most?</span><span className="ao-rs-nt">From 20 interviews with people curious about mysterious, unexplained and complex phenomena.</span></figcaption>
              <div className="ao-rs-vb__c">
                <ul>{CATEGORIES.map(([k, v], i) => <li key={k} className={i ? undefined : 'is-top'}><b><N v={v} /></b><i data-g="y" style={{ height: v * VB }} /></li>)}</ul>
                <ul className="ao-rs-vb__l">{CATEGORIES.map(([k], i) => <li key={k}><span>{k}</span><span aria-hidden="true">{SHORT[i]}</span></li>)}</ul>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* ============ the wall ============ */}
      <div className="ao-rs-comp">
        <div className="ao-rs-g ao-rs-top">
          <h3 className="ao-rs-h2">Three competitors, one subject each</h3>
          <p className="ao-rs-ld">The Observatory brings <mark>multiple anomaly categories into one platform.</mark></p>
        </div>
        <div className="ao-rs-wall" data-wall="">
          {RIVALS.map((r) => (
            <figure key={r.n}>
              <div className="ao-rs-wall__p"><img src={img(r.pic)} alt={r.alt} loading="lazy" decoding="async" style={{ objectPosition: r.pos }} /></div>
              <figcaption>
                <div className="ao-rs-wall__h">
                  <span className="ao-rs-wall__l"><img src={img(r.logo)} alt={r.la} loading="lazy" decoding="async" /></span>
                  <div><h4>{r.n}</h4><p className="ao-rs-wall__f">{COMP[1][r.c]}</p></div>
                </div>
                <dl><div><dt>Strength</dt><dd>{COMP[11][r.c]}</dd></div><div><dt>Limitation</dt><dd>{COMP[12][r.c]}</dd></div></dl>
                <p className="ao-rs-wall__by">Image: {r.by}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* ============ from above ============ */}
      <div className="ao-rs-aff" data-aff-room="">
        <img className="ao-rs-bg" src={img('render-elevated')} alt="" loading="lazy" decoding="async" data-aff-bg="" />
        <div className="ao-rs-map" data-map="">
          <header>
            <h3 className="ao-rs-h2">Twenty observations settled into five patterns</h3>
            <p>Every note is one observation from our research. Notes that belong together share a colour.</p>
          </header>
          {AFFINITY.map(([h, notes], i) => (
            <section key={h} className={`ao-rs-cl ao-rs-cl--${i + 1}`} data-cl="">
              <h4><span>{CLUSTER[h] || h}</span></h4>
              <ul>{notes.map((n) => <li key={n} data-note="">{n}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>

      {/* ============ the corridor ============ */}
      <div className="ao-rs-user" data-user="">
        <img className="ao-rs-bg" src={img('nav-2')} alt="" loading="lazy" decoding="async" data-user-bg="" />
        <div className="ao-rs-per" data-per="">
          <div className="ao-rs-per__ph" data-photo=""><img src={img('persona-full')} width="1145" height="1280" alt="Shanaya Singhania" /></div>
          <div className="ao-rs-glass ao-rs-per__c" data-card="">
            <h3 className="ao-rs-h2">Shanaya Singhania</h3>
            <p className="ao-rs-per__r">College Student | Mystery Seeker</p>
            <dl className="ao-rs-dl">{CARD.map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>
          </div>
        </div>
        <div className="ao-rs-lead">
          <i className="ao-rs-thread" data-thread="" aria-hidden="true" />
          <h4 className="ao-rs-emp__t">Empathy map</h4>
          <dl className="ao-rs-dl ao-rs-emp" data-emp="">{EMP.map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>
          <div className="ao-rs-jr__t"><h3 className="ao-rs-h2">Her journey through one mystery</h3><p className="ao-rs-nt">The line follows the emotion named at each stage. It is not a score.</p></div>
        </div>
        <div className="ao-rs-jr">
          <div className="ao-rs-jr__c" style={{ height: JH }} aria-hidden="true">
            <svg viewBox={`0 0 600 ${JH}`} preserveAspectRatio="none">
              <path className="ao-rs-jr__l" d={LINE} />
            </svg>
            {PT.map((p, i) => <span key={i}><i style={{ left: `${p[0] / 6}%`, top: p[1], '--drop': `${JH - p[1] - 7}px` }} /><b className={LV[i] ? 'is-low' : undefined} style={{ left: `${p[0] / 6}%`, top: p[1] + (LV[i] ? 16 : -16) }}>{JOURNEY[i][1]}</b></span>)}
          </div>
          <ol>{JOURNEY.map((j, i) => <li key={j[0]}><h4>{j[0]}</h4><em className={LV[i] ? 'is-low' : undefined}>{j[1]}</em><p>{j[2]}</p></li>)}</ol>
        </div>
      </div>

      {/* ============ outside again ============ */}
      <div className="ao-rs-prob" data-prob="">
        <div className="ao-rs-prob__pic" data-portal=""><img src={img('hero')} width="2560" height="1272" alt="The whole Observatory inside its orbital ring, with a striped planet behind it" loading="lazy" decoding="async" /></div>
        <div className="ao-rs-g ao-rs-prob__tx">
          <h3 className="ao-rs-h2">The problem</h3>
          <p className="ao-rs-prob__s">This creates a gap between users’ <mark>desire to investigate the unknown</mark> and their <mark>ability to meaningfully explore</mark> the evidence, theories, and unanswered questions surrounding these cases.</p>
          <p className="ao-rs-prob__w">Curiosity-driven users interested in mysterious and unexplained phenomena often struggle to make sense of cases where evidence is incomplete, theories conflict, and the phenomena themselves are difficult to visualize or experience. Conventional screen-based content largely positions users as passive observers, limiting their ability to actively explore different possibilities and develop their own understanding.</p>
        </div>
        <div className="ao-rs-hmw" data-hmw="">
          <h3 className="ao-rs-h2">How might we</h3>
          <ul>{HMW.map((q, i) => <li key={q}><p><M t={q.replace('How might we ', '')} h={HI[i]} /></p></li>)}</ul>
        </div>
      </div>
    </section>
  )
}
