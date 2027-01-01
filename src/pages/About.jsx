import { useEffect, useRef } from 'react'
import Button from '../components/Button'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import LetsConnect from '../components/LetsConnect'
import SiteRail from '../components/SiteRail'
import GrainField from '../components/GrainField'
import { DownloadIcon } from '../../packages/design-system/src/index.js'
import { initAboutMotion } from './about/aboutMotion'
import './about/about.css'

/* About Me: the page approved in the playground (labs/about-final), on the site's own
   components. All copy is dummy text until the final copy arrives. */

// Portrait: her homepage photo (the night portrait from the homepage About Me section).
// Set PHOTO to null to show the labelled placeholder instead.
const PHOTO = '/about-hero.webp'
const RESUME = '/Suhani_Resume.pdf'

const STORY_LEAD = ['Lorem ipsum dolor sit amet, a designer who ', 'consectetur', ' adipiscing elit, sed do eiusmod tempor and incididunt ut labore.']
const STORY = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.',
]
const QUOTE = 'Lorem ipsum dolor sit amet, a pull quote in her own words.'

const EXP = [
  { k: 'work', y: '20XX — Present', t: 'Lorem Ipsum', r: 'Lorem ipsum dolor' },
  { k: 'study', y: '20XX — 20XX', t: 'Dolor Sit', r: 'Dolor sit amet' },
  { k: 'work', y: '20XX — 20XX', t: 'Amet Studio', r: 'Consectetur adipiscing' },
  { k: 'study', y: '20XX — 20XX', t: 'Consectetur', r: 'Sed do eiusmod' },
  { k: 'work', y: '20XX — 20XX', t: 'Adipiscing', r: 'Tempor incididunt' },
  { k: 'study', y: '20XX — 20XX', t: 'Elit Sed', r: 'Ut labore dolore' },
]

const AWARDS = [
  { k: 'Award', t: 'Lorem ipsum dolor', o: 'Lorem · 20XX' },
  { k: 'Certificate', t: 'Dolor sit amet', o: 'Ipsum · 20XX' },
  { k: 'Certificate', t: 'Dolor sit amet', o: 'Ipsum · 20XX' },
  { k: 'Award', t: 'Lorem ipsum dolor', o: 'Lorem · 20XX' },
  { k: 'Certificate', t: 'Dolor sit amet', o: 'Ipsum · 20XX' },
  { k: 'Award', t: 'Lorem ipsum dolor', o: 'Lorem · 20XX' },
]

const INTERESTS = [
  { t: 'Lorem ipsum', d: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { t: 'Dolor sit', d: 'Sed do eiusmod tempor incididunt ut labore et dolore.' },
  { t: 'Amet consectetur', d: 'Ut enim ad minim veniam, quis nostrud exercitation.' },
  { t: 'Adipiscing elit', d: 'Duis aute irure dolor in reprehenderit in voluptate.' },
]

const SKILLS = [
  'Product Design', 'User Interface Design', 'User Experience Design', 'Product Thinking', 'Design Systems',
  'AI-Assisted Design', 'User Research', 'Information Architecture', 'Responsive Design', 'Prototyping',
  'Brand Identity Design', 'Visual Storytelling', 'Video & Reel Editing', 'Spatial Design',
  'Immersive Experience Design', 'AI-Assisted 3D Modelling', 'Environment Design',
]

// the site's own tool icons (public/tools)
// logos are the makers' own app icons; nothing here is drawn by hand
const TOOLS = [
  { n: 'Figma', i: 'app/figma.webp' }, { n: 'Figma Make / Figma Agent', i: 'app/figma.webp' },
  { n: 'Adobe Illustrator', i: 'app/illustrator.webp' }, { n: 'Adobe Photoshop', i: 'app/photoshop.webp' },
  { n: 'Adobe After Effects', i: 'app/after-effects.webp' }, { n: 'Adobe Firefly', i: 'firefly.svg' },
  { n: 'Framer', i: 'app/framer.webp' }, { n: 'Blender', i: 'app/blender.webp' }, { n: 'Unity', i: 'app/unity.webp' },
  { n: 'Canva', i: 'canva.png' }, { n: 'Claude Code / Claude Design', i: 'app/claude.webp' },
  { n: 'Antigravity / Vibe Code', i: 'app/antigravity.webp' }, { n: 'ChatGPT / Codex', i: 'app/chatgpt.webp' },
]
const Replay = ({ what }) => (
  <Button variant="secondary" size="sm" data-replay={what} aria-label={`Replay the ${what} animation`}
    icon={<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>}>Replay</Button>
)

// her videos go in public/videos/life/; until then each card shows a labelled placeholder
const LIFE = [
  { t: 'Fitness', d: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', src: '/videos/life/fitness.mp4' },
  { t: 'Exploring', d: 'Lorem ipsum dolor sit amet, sed do eiusmod tempor.', src: '/videos/life/exploring.mp4' },
  { t: 'Dance & Fun', d: 'Lorem ipsum dolor sit amet, ut labore et dolore magna.', src: '/videos/life/dance.mp4' },
]

const RAIL_SECTIONS = [
  { label: 'The Hero Section', id: 'about-top' },
  { label: 'My Story', id: 'story' },
  { label: 'Experience & Education', id: 'experience' },
  { label: 'Awards & Certificates', id: 'awards' },
  { label: "What I'm Interested In", id: 'interests' },
  { label: 'Skills & Expertise', id: 'skills' },
  { label: 'Tools & Software', id: 'tools' },
  { label: 'Life Beyond Design', id: 'life' },
  { label: 'Get in Touch', id: 'lets-connect' },
  { label: 'The Footer', id: 'site-footer' },
]

const REDUCE = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// section label: exactly the Let's Connect label (.lc-head: pulsing dot, pink number — label, rule)
function Label({ num, children }) {
  return (
    <div className="lc-head" data-rv="fade">
      <span className="dot" />
      <span className="k"><b>{num}</b> — {children}</span>
      <span className="rule" />
    </div>
  )
}

const HeroTitle = () => <h1 className="hx-title">Lorem <em>ipsum</em></h1>

// the portrait, or its labelled placeholder (same size and crop, so the light and the hand-off work either way)
function Portrait({ className, alt = '' }) {
  if (PHOTO) return <img className={className} src={PHOTO} alt={alt} />
  return <div className={`${className} ph ph--portrait`} role={alt ? 'img' : undefined} aria-label={alt || undefined}><span className="ph-c">Portrait · placeholder</span></div>
}

export default function About() {
  const rootRef = useRef(null)

  useEffect(() => {
    const html = document.documentElement
    html.classList.add('ab-on')
    const root = rootRef.current
    let cleanup = () => {}
    let alive = true
    // wait for fonts and images so the heap and the photo are measured at their real size
    const imgs = [...root.querySelectorAll('img')].filter((i) => !i.complete)
    Promise.all([
      document.fonts ? document.fonts.ready : null,
      ...imgs.map((i) => new Promise((r) => { i.onload = i.onerror = r })),
    ]).then(() => { if (alive) cleanup = initAboutMotion(root) })
    return () => { alive = false; cleanup(); html.classList.remove('ab-on') }
  }, [])

  return (
    <>
      <GrainField />
      <SiteNav />
      <SiteRail sections={RAIL_SECTIONS} />

      <div className="ab" ref={rootRef}>
        {!REDUCE && (
          <div className="px" aria-hidden="true">
            <Portrait className="px-img" />
            <HeroTitle />
            <div className="px-shade" />
            <div className="px-dark" />
            <div className="px-fade" />
          </div>
        )}

        {/* 1 · Hero: light reveal → zoom → dark → into My Story */}
        <section className="hx" id="about-top">
          {REDUCE && (<><Portrait className="hx-still" /><HeroTitle /></>)}
          <div className="hx-copy">
            <p className="hx-name">Dolor <em>sit</em></p>
            <p className="copy">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>
          <div className="hx-cue">
            <div className="cs-hero__cue" aria-hidden="true">
              <span className="k">Move the light · scroll to switch it on</span>
              <span className="cs-hero__cue-rule"><span className="cs-hero__cue-dot" /></span>
            </div>
          </div>
        </section>

        {/* 2 · My Story + Download Resume */}
        <section className="d1-story" id="story">
          <Label num="02">My Story</Label>
          <p className="d1-lead" data-fill="">{STORY_LEAD[0]}<em>{STORY_LEAD[1]}</em>{STORY_LEAD[2]}</p>
          <div className="d1-story-grid">
            <figure className="d1-neg"><div className="d1-neg-f"><Portrait className="photo" alt="Suhani" /></div></figure>
            <div className="d1-story-copy">
              {STORY.map((p) => <p className="copy" data-lines="" key={p.slice(0, 12)}>{p}</p>)}
              <blockquote className="d1-quote">“{QUOTE}”</blockquote>
              <div className="st-btn">
                <Button as="a" href={RESUME} download="Suhani_Shahu_Resume.pdf" variant="primary" size="md" iconTrailing={<DownloadIcon width={14} height={14} />}>
                  Download Resume
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 3 · Experience & Education */}
        <section className="d1-exp" id="experience">
          <div className="d1-head"><Label num="03">Experience &amp; Education</Label></div>
          <div className="d1-strip">
            <i className="d1-meter"><i /></i>
            <div className="d1-band" aria-hidden="true" />
            {EXP.map((e, i) => (
              <article className="d1-row" key={i}>
                <h3>{e.t}</h3>
                <p className="d1-role">{e.r}</p>
                <p className="mono"><b>{e.k === 'work' ? 'Work' : 'Study'}</b> · {e.y}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4 · Awards & Certificates */}
        <section className="g3-aw" id="awards">
          <div className="g3-head"><Label num="04">Awards &amp; Certificates</Label></div>
          <div className="g3-coins">
            {AWARDS.map((a, i) => (
              <div className="g3-coin" key={i}>
                <div className="g3-coin-in">
                  <div className="ph"><span className="ph-tag"><b>{a.k}</b></span></div>
                  <div className="g3-coin-cap"><p className="mono">{a.o}</p><h3>{a.t}</h3></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5 · What I'm Interested In */}
        <section className="w2-int" id="interests">
          <div className="w2-int-stage">
            <div className="w2-hd"><Label num="05">What I&apos;m Interested In</Label></div>
            <div className="w2-quad">
              {INTERESTS.map((x, i) => (
                <article className="w2-piece" key={x.t}><p className="w2-n">0{i + 1}</p><h3>{x.t}</h3><p className="copy">{x.d}</p></article>
              ))}
            </div>
          </div>
        </section>

        {/* 6 · Skills & Expertise */}
        <section className="d1-sk" id="skills">
          <div className="d1-head ab-replay-head"><Label num="06">Skills &amp; Expertise</Label><Replay what="skills" /></div>
          <div className="d1-heap">{SKILLS.map((s) => <span className="pill" key={s}>{s}</span>)}</div>
        </section>

        {/* 7 · Tools & Software */}
        <section className="w2-tools" id="tools">
          <div className="w2-hd ab-replay-head"><Label num="07">Tools &amp; Software</Label><Replay what="tools" /></div>
          <div className="w2-tray">
            {TOOLS.map((t) => (
              <span className="tb" title={t.n} key={t.n}>
                {t.i ? <img src={`/tools/${t.i}`} alt="" draggable="false" /> : <b>{t.n.slice(0, 2)}</b>}
                <small>{t.n}</small>
              </span>
            ))}
          </div>
        </section>

        {/* 8 · Life Beyond Design */}
        <section className="life" id="life">
          <div className="life-stage">
            <div className="life-hd"><Label num="08">Life Beyond Design</Label></div>
            <div className="life-grid">
              {LIFE.map((l) => (
                <article className="life-card no-video" tabIndex={0} aria-label={l.t} key={l.t}>
                  <div className="life-ph" aria-hidden="true"><span><b>{l.t} video</b></span></div>
                  <video className="life-video" data-src={l.src} muted loop playsInline preload="metadata" disablePictureInPicture aria-hidden="true" />
                  <div className="life-cap"><i className="life-line" /><h3>{l.t}</h3><p>{l.d}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      <LetsConnect num="09" />
      <SiteFooter />
    </>
  )
}
