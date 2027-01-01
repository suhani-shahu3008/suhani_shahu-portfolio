import { useLayoutEffect, useRef, useState } from 'react'
import { initInteractionsMotion } from './gloitelInteractionsMotion'
import './gloitelInteractions.css'

/* 04 · Micro interactions and animations. The components of section 03 in use: everything that is a prototype in the Figma file works here in the same way.
   Triggers and timings are the ones set there: hover and questions 1.02 s, toggles .64 s, the logo of a tool 1.66 s, all "gentle"; the light of the label 4 x .6 s, linear.
   Every picture is an export of the Figma design ("Suhani Gloitel" and "New Web 2"), once at rest and once in its other state. */
const IX = '/case-studies/gloitel-consulting/img/ix/'
const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const noMouse = () => !matchMedia('(hover: hover)').matches

/* picture, width and height in the design, name, trigger, time; hover: also reacts to the pointer */
const BUTTONS = [
  ['b1', 126, 40, 'Button', 'Click', '0.64 s', 'Get in Touch'],
  ['b2', 130, 26, 'Text link', 'Hover or click', '1.02 s', 'View Details', true],
  ['b3', 77, 75, 'Social icon', 'Hover or click', '1.02 s', 'LinkedIn', true],
]
const FILTERS = [['LLMs', 71], ['RAG/Orchestration', 172], ['Vector DBs', 115], ['ML', 54], ['MLOps', 84], ['Serving', 87], ['Observability', 131], ['Cloud AI', 95]]
/* the menus, in two columns of 222 and 244 by 220: [left edge, top, width] of every heading and link, and its words */
const MENUS = [
  ['what', 'What we do', 132, [[['AI & Intelligent Systems', 8, 13, 181], ['AI Strategy & Consulting', 18, 65, 177], ['Generative AI & LLMs', 18, 97, 156], ['AI Agents & Automation', 18, 129, 173], ['ML & Predictive Analytics', 18, 161, 184], ['AI Integration', 18, 193, 105]], [['Product Engineering', 6, 13, 155], ['Discovery & Validation', 15, 65, 164], ['MVP Development', 15, 97, 137], ['Platform Scaling', 15, 129, 122], ['Fractional Engineering Teams', 15, 161, 208]]]],
  ['industries', 'Industries', 118, [[['Domain & Industries', 9, 13, 154], ['Healthcare & Medtech', 18, 65, 164], ['Finance & Banking', 18, 97, 137]], [['E-Commerce & Retail', 27, 65, 158], ['Real Estate & PropTech', 27, 97, 167]]]],
  ['engineering', 'Engineering', 128, [[['Types of Engineering', 8, 13, 159], ['AI Engineering', 18, 65, 110], ['Frontend Engineering', 18, 97, 157], ['Backend Engineering', 18, 129, 153]], [['Mobile Engineering', 19, 65, 140], ['Full Stack Engineering', 19, 97, 159], ['DevOps & Cloud', 19, 129, 123]]]],
]
const ROWS = [[1, 'Clarity on where AI will create measurable business impact'], [2, 'A prioritised use case stack ranked by value and feasibility'], [4, 'A structured roadmap aligned to business priorities']]
/* question, answer, height of the open card on the website and on a phone */
const FAQ = [
  ['How fast can you actually build an MVP?', 'Depends on scope. A single-workflow web app with auth and one integration: 4 to 5 weeks. A cross-platform mobile app with a backend: 6 to 8 weeks. We scope accurately before we commit.', 170, 194],
  ['Can we add features mid-build?', 'Yes, but it extends the timeline. We use a change request process so additions are explicit decisions, not scope creep.', 146, 170],
  ['Who owns the code?', 'You do. 100%. We transfer all repositories, credentials, and infrastructure on handoff.', 146, 146],
  ['What if we want to continue building after the MVP?', 'Most clients do. We offer ongoing sprint-based development or a fractional team model depending on your needs.', 146, 194],
]
const ALERTS = [['error', 'Error', 'Not a build-first approach without a validated roadmap'], ['warning', 'Warning', 'When teams have conflicting opinions about what users want'], ['success', 'Success', 'Validating direction before hiring.']]
/* the tabs of the AI Integration page: width, and the tools in the order of the picture */
const TABS = [
  ['AI APIs', 83, ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'AWS Bedrock', 'Cohere', 'Replicate']], ['Serving', 87, 5], ['Messaging', 111, 4], ['Monitoring', 112, 5], ['Infrastructure', 134, 6], ['Data', 67, 6],
]
/* the light of the label in its four states: the matrix of the gradient in the design, times ten for a gradient drawn at a tenth of the size */
const STEPS = ['.680801, -.752273, .5028, .535625', '.940552, -.288636, .192917, .739987', '-.95731, .670455, -.448114, -.753171', '-1.1626, .188636, -.12608, -.914683']

const words = (text) => text.split(' ').flatMap((w, i) => [i ? ' ' : '', <span key={i}>{w}</span>])
/* the real size of every picture, so that nothing moves while they load */
const SIZE = [['c-plan', 1239, 1857], ['c-wide', 2142, 802], ['rp', 1080, 445], ['r', 2105, 280], ['a-', 1005, 602]]
const Pic = ({ src, alt = '', ...rest }) => { const s = SIZE.find(([n]) => src.startsWith(n)); return <img src={`${IX}${src}.webp`} alt={alt} width={s?.[1]} height={s?.[2]} loading="lazy" decoding="async" {...rest} /> }
const About = ({ name, children, spec }) => (
  <div className="gi-about" data-rise=""><h3>{name}</h3><p className="go-p">{children}</p>
    {spec && <dl>{spec.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}</div>
)
/* a button of her design: the same button twice, at rest and on, and one turns into the other */
const Two = ({ src, alt = '' }) => <><Pic src={src} alt={alt} /><Pic src={`${src}-on`} /></>
/* a card; on a phone a list row runs over three lines, in a narrower card */
const Row = ({ n, on = '', alt = '' }) => <picture><source media="(max-width: 640px)" srcSet={`${IX}rp${n}${on}.webp`} width="1080" height="445" /><Pic src={`r${n}${on}`} alt={alt} /></picture>
const Card = ({ name, children }) => <div className={`gi-card gi-${name}`}>{children}</div>
/* where there is no mouse, a tap shows the hover state of a card, and another tap ends it */
const tap = (e) => { const card = e.target.closest('.gi-card, .gi-tool, .gi-menu i'); if (!card || !noMouse()) return; const lit = card.classList.contains('is-lit'); e.currentTarget.querySelectorAll('.is-lit').forEach((c) => c.classList.remove('is-lit')); card.classList.toggle('is-lit', !lit) }

/* the label, drawn from the values of the design: 128.2 by 40, and a light that is moved round the border by the matrix of its gradient */
const Label = ({ step }) => <div className={`gi-tag${step === undefined ? '' : ' gi-tag--still'}`} style={step === undefined ? undefined : { '--m': `matrix(${STEPS[step]}, 0, 0)` }}><i><b /></i><img src={`${IX}tag.svg`} alt={step === undefined ? 'Get in Touch label with a blue light that travels around its border' : ''} width="128" height="40" /></div>

/* one button with its name, its trigger and the state it is in now */
function Try({ item: [src, w, h, name, trigger, time, label, hover], on, set }) {
  const mouse = (v) => (hover ? (e) => { if (e.pointerType === 'mouse') set(v) } : undefined)
  return (
    <li data-try="">
      <div className="gi-try"><button type="button" className="gi-two" style={{ '--w': w, '--h': h, '--t': time === '0.64 s' ? '.64s' : '1.02s' }} aria-label={label} aria-pressed={on} onPointerEnter={mouse(true)} onPointerLeave={mouse(false)} onClick={() => set(hover && !noMouse() ? true : !on)}><Two src={src} /></button></div>
      <p><b>{name}</b> {trigger}, {time}</p><p className="gi-now" data-on={on}>{on ? 'Active' : 'Default'}</p>
    </li>
  )
}

/* the navigation, close up: an item opens its menu, and every heading and link in it turns blue under the pointer */
function Menu({ at, set }) {
  return (
    <div className="go-win gi-nav" data-menu="">
      <div className="gi-bar">{MENUS.map(([id, name, w]) => { const on = at === id; return <button key={id} type="button" className="gi-two" style={{ '--w': w, '--h': 50, '--t': '.35s' }} aria-label={name} aria-expanded={on} onClick={() => set(on ? null : id)}><Two src={`n-${id}`} /></button> })}</div>
      <div className="gi-menus">
        {MENUS.map(([id, name, , cols]) => (
          <div key={id} className={`gi-menu gi-menu--${id}${at === id ? ' is-on' : ''}`} onClick={tap}>
            {cols.map((links, c) => { const W = c ? 244 : 222, src = `m-${id}-${c + 1}`
              return <div key={src} style={{ '--w': W }}><img src={`${IX}${src}.webp`} width={W * 4} height="880" loading="lazy" decoding="async" alt={at === id ? `${name}: ${links.map(([t]) => t).join(', ')}` : ''} />
                {links.map(([t, x, y, w]) => { const from = (v, all) => `${(v / all) * 100}%`; return <i key={t} style={{ '--src': `url(${IX}${src}.webp)`, clipPath: `inset(${from(y - 6, 220)} ${from(W - x - w - 6, W)} ${from(199 - y, 220)} ${from(x - 4, W)})` }} /> })}</div> })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function GloitelInteractions() {
  const root = useRef(null), used = useRef({})
  const [still] = useState(isStill)
  const [tries, setTries] = useState([false, false, false]), [filters, setFilters] = useState([0]), [menu, setMenu] = useState(still ? 'what' : null), [faq, setFaq] = useState(still ? 0 : null), [tab, setTab] = useState(0)
  const one = (i, v) => setTries((now) => now.map((x, k) => (k === i ? v : x)))
  /* each block shows itself once on arrival, unless the visitor has already used it */
  useLayoutEffect(() => (still ? undefined : initInteractionsMotion(root.current, { used: used.current, press: one, open: () => setMenu((now) => now ?? 'what'), ask: () => setFaq((now) => now ?? 0) })), [still])
  const mine = (key, fn) => (...a) => { used.current[key] = true; fn(...a) }
  const count = (t) => (Array.isArray(t) ? t.length : t)

  return (
    <section className="gc-ix" id="gc-interactions" ref={root} aria-labelledby="gc-interactions-title">
      <header className="go-row gi-top">
        <p className="go-k gi-top__k"><b>04</b> / Micro interactions and animations</p>
        <h2 className="go-h" id="gc-interactions-title" data-say="">{words('Hover, Click')} <em>{words('and See It Respond')}</em></h2>
        <p className="go-p" data-rise="">Components to try out. Triggers and timings come from the Figma prototype.</p>
      </header>

      {/* ============ the light of the label ============ */}
      <div className="go-win gi-light" data-light=""><img src="/case-studies/gloitel-consulting/img/hero-light.webp" alt="" loading="lazy" decoding="async" /><Label /></div>
      <div className="go-row gi-steps">
        <About name="Border light">A label above a page heading. The light runs by itself, in four steps, and starts again.</About>
        <ol data-steps="" aria-label="The four steps of the light">{STEPS.map((_, i) => <li key={i}><Label step={i} /><p><b>{i + 1}</b> 0.6 s</p></li>)}</ol>
      </div>

      {/* ============ buttons ============ */}
      <div className="go-row gi-head"><About name="Buttons and links">Click the button to switch it on, and again to switch it off. The link and the icon also answer to hover.</About></div>
      <ul className="gi-tries" data-tries="">{BUTTONS.map((b, i) => <Try key={b[0]} item={b} on={tries[i]} set={mine('tries', (v) => one(i, v))} />)}</ul>
      <div className="go-row gi-filters">
        <p className="go-p" data-rise="">Each filter switches on and off.</p>
        <div data-filters="" role="group" aria-label="Filter buttons">{FILTERS.map(([name, w], i) => <button key={name} type="button" className="gi-two" style={{ '--w': w, '--h': 40, '--t': '.64s' }} aria-label={name} aria-pressed={filters.includes(i)} onClick={mine('filters', () => setFilters((now) => (now.includes(i) ? now.filter((k) => k !== i) : [...now, i])))}><Two src={`f${i + 1}`} /></button>)}</div>
      </div>

      {/* ============ menu ============ */}
      <div className="go-row gi-side gi-side--menu">
        <About name="Mega menu" spec={[['Open', 'Click'], ['Headings and links', 'Hover, 1.02 s'], ['Now', menu ? MENUS.find(([id]) => id === menu)[1] : 'Closed']]}>Click an item to open its menu, and again to close it. Then move over the headings and links.</About>
        <Menu at={menu} set={mine('menu', setMenu)} />
      </div>

      {/* ============ cards ============ */}
      <div className="go-row gi-head"><About name="Cards">On hover, the icon fills with blue and the border turns blue too. It works the same way in all three layouts.</About></div>
      <div className="gi-cards" data-cards="" onClick={tap}>
        <Card name="plan"><Two src="c-plan" alt="Growth Pod: 4 to 6 engineers, best for active product development with multiple parallel workstreams" /></Card>
        <div>
          <Card name="wide"><Two src="c-wide" alt="Performance Optimization: identify and fix the bottlenecks that matter" /></Card>
          {ROWS.map(([n, text]) => <Card key={n} name="row"><Row n={n} alt={text} /><Row n={n} on="-on" /></Card>)}
        </div>
      </div>

      {/* ============ questions ============ */}
      <div className="go-row gi-side gi-side--faq">
        <About name="Questions" spec={[['Open and close', 'Click, 1.02 s'], ['Height', 'Follows the answer'], ['Sign', 'Plus becomes minus']]}>Click a question to read the answer. Another one closes the first.</About>
        <ul className="gi-faq" data-ask="">{FAQ.map(([q, a, h, p], i) => { const on = faq === i, n = i + 1
          const Side = ({ s, alt }) => <picture><source media="(max-width: 640px)" srcSet={`${IX}qp${n}${s}.webp`} /><img src={`${IX}q${n}${s}.webp`} alt={alt} loading="lazy" decoding="async" /></picture>
          return <li key={q} className={on ? 'is-open' : undefined} style={{ '--open': h, '--open-p': p, '--shut-p': n === 4 ? 102 : 78 }}><button type="button" aria-expanded={on} onClick={mine('faq', () => setFaq(on ? -1 : i))}>{Side({ s: '', alt: on ? '' : q })}{Side({ s: '-on', alt: on ? `${q} ${a}` : '' })}</button></li> })}</ul>
      </div>

      {/* ============ alerts ============ */}
      <div className="go-row gi-head"><About name="Alerts">Hover over each one: red is an error, orange a warning and green a success.</About></div>
      <div className="gi-alerts" data-alerts="" onClick={tap}>{ALERTS.map(([id, name, text]) => <Card key={id} name={id}><Two src={`a-${id}`} alt={`${name} alert: ${text}`} /></Card>)}</div>

      {/* ============ tabs ============ */}
      <div className="go-row gi-head"><About name="Tabs and tools">Click a tab: the panel takes the height its tools need. Hover over a tool and its logo grows.</About></div>
      <div className="gi-stack" data-stack="">
        <div className="gi-tabs" role="tablist" aria-label="Technologies of AI Integration">{TABS.map(([name, w], i) => <button key={name} type="button" role="tab" id={`gi-tab-${i}`} aria-controls="gi-panel" className="gi-two" style={{ '--w': w, '--h': 40, '--t': '.64s' }} aria-label={name} aria-selected={tab === i} onClick={mine('tab', () => setTab(i))}><Two src={`t${i + 1}`} /></button>)}</div>
        <div className="gi-room"><div className="gi-panel" role="tabpanel" id="gi-panel" aria-labelledby={`gi-tab-${tab}`} style={{ '--rows': Math.ceil(count(TABS[tab][2]) / 5), '--rows-p': Math.ceil(count(TABS[tab][2]) / 2) }} onClick={tap}>
          {TABS.map(([name, , tools], i) => { const n = count(tools); return <div key={name} className={`gi-tools${i === tab ? ' is-on' : ''}${n < 6 ? ' gi-tools--mid' : ''}`} style={{ '--n': n, '--tiles': `url(${IX}tools${i + 1}.webp)`, '--logos': `url(${IX}logos${i + 1}.webp)` }}>{Array.from({ length: n }, (_, k) => <div key={k} className="gi-tool" style={{ '--at': `${(k / (n - 1)) * 100}% 0` }}><i /></div>)}</div> })}
        </div></div>
      </div>
    </section>
  )
}
