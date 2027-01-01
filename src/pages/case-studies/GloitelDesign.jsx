import { useLayoutEffect, useRef, useState } from 'react'
import { initDesignMotion } from './gloitelDesignMotion'
import './gloitelDesign.css'

/* 03 · UI/UX design, one story in two parts:
     A  the components from her own library: menu, type, buttons, label, cards, questions, alerts, content blocks, tools
        what can be used on the website can be used here: menus open, questions fold, tabs switch, buttons respond, cards change on hover
     B  five sections of the What We Do pages, each with a different layout
   Every picture is an export of the Figma design ("Suhani Gloitel" and "New Web 2"). Cards that change on hover in Figma have two
   pictures, at rest and on hover, and change with the timing set there. Pages are built from their real layers so that these can arrive one by one. */
const UI = '/case-studies/gloitel-consulting/img/ui/'
const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const STATES = [['home', 0], ['what', 13], ['industries', 34], ['engineering', 56], ['resources', 74], ['about', 90], ['career', 100]]
/* picture, width in the design, use, size and line height, the words */
const TYPE = [
  ['type-h', 563.3, 'Section heading', '48 / 63', 'Diagnose Before You Deploy'],
  ['type-c', 109.7, 'Card heading', '28 / 33', 'Discover'],
  ['type-r', 651.5, 'List row', '24 / 33', 'Clarity on where AI will create measurable business impact'],
  ['type-b', 158, 'Text', '16 / 24', 'Map workflows and identify value leakage.'],
]
/* the blue and the glass button with an arrow have the size and the padding of the white one: 150 by 44 */
const BUTTONS = [['b-blue', 134, 'Get In Touch, blue', 50], ['b-blue-a', 150, 'Get In Touch, blue with an arrow', 50], ['b-white', 134, 'Get In Touch, white'], ['b-white-a', 150, 'Get In Touch, white with an arrow'], ['b-glass', 134, 'Get In Touch, glass'], ['b-glass-a', 150, 'Get In Touch, glass with an arrow']]
/* the items of the navigation bar: name, left edge and width in the design (1440), and the columns of links in their mega menu (1280): left edge, width of each link */
const NAV = [['home', 'Home', 318, 66], ['what', 'What we do', 393, 132, [[56, 161, 140, 157, 167, 88], [276, 147, 120, 106, 191], [519, 124, 104, 178, 132], [749, 156, 83, 103, 167, 106]]], ['industries', 'Industries', 540, 118, [[57, 147, 120], [288, 142, 151], [523, 47, 109]]],
  ['engineering', 'Engineering', 670, 130, [[56, 93, 140, 136], [280, 124, 143, 107], [507, 100, 99, 115]]], ['resources', 'Resources', 813, 102], ['about', 'About', 919, 72, [[57, 80, 80, 106, 110], [250, 89, 129, 150], [483, 62, 76, 123]]], ['career', 'Career', 995, 76, [[57, 106, 105], [247, 131, 72], [462, 121, 112], [666, 134, 71]]]]
const CARDS = ['Discover: map workflows and identify value leakage', 'Assess: evaluate readiness and implementation constraints', 'Rank: prioritize use cases by value, feasibility and ROI', 'Enable: define pilot scope and execution roadmap']
/* red with a cross, orange with an exclamation mark, green with a tick */
const ALERTS = [['alert-1', 'Error alert: Not a vendor-led engagement where we pre-sell a solution'], ['alert-w', 'Warning alert: Designing a new product or feature without user feedback'], ['alert-s', 'Success alert: Clear roadmap, limited execution capacity'], ['alert-2', 'Error alert at rest: Not a free strategy workshop with vague outputs']]
const INDUSTRIES = ['Finance', 'Real Estate', 'Healthcare', 'Media & Publishing', 'Legal']
const FAQ = [["What if we don't know where to start?", "That's exactly the situation this engagement is built for. We guide the entire discovery process. You don't need to arrive with defined use cases."], ['How quickly will we see results?', 'The Discovery Sprint delivers actionable output in 3 to 4 weeks. Pilot programs following Discovery typically show results within 6 to 10 weeks.'],
  ['What happens after the Discovery Sprint?', 'If Discovery identifies a viable pilot, we scope and run the AI Pilot Program. Production build and scale only follows after the pilot demonstrates ROI.'], ['Does leadership need to be involved?', 'Yes, directly. This engagement is run with business stakeholders, not delegated to IT teams. If leadership cannot participate, this is likely not the right fit.']]
/* name, left edge and width of the tab in the picture (1284), left edge of its first tool, the tools */
const TABS = [['Frameworks', 293.5, 122, 76.5, 5], ['Tool Integration', 435.5, 147, 309.3, 3], ['Memory', 602.5, 94, 192.9, 4], ['Observability', 716.5, 131, 192.9, 4], ['Deployment', 867.5, 123, 76.5, 5]]
/* the six cards round the centre, in the order of the clock: number of the picture, left and top in the design, way out from the centre */
const ORBIT = [[1, 567.9, 486.9, 0, -1], [2, 1032.9, 762.9, 1, -0.4], [4, 998.9, 1181.8, 1, 0.5], [6, 566.9, 1384.3, 0, 1], [5, 136.9, 1181.8, -1, 0.5], [3, 102.9, 762.9, -1, -0.4]]

const words = (text) => text.split(' ').flatMap((w, i) => [i ? ' ' : '', <span key={i}>{w}</span>])
const Say = ({ as: Tag, id, plain, blue }) => <Tag className="go-h" id={id} data-say="">{words(plain)} <em>{words(blue)}</em></Tag>
/* the real size of every picture, so that nothing moves while they load */
const SIZE = [['nav', 2880, 180], ['mega', 2560, 702], ['state', 1824, 134], ['label', 772, 440], ['card', 760, 663], ['faq-1-on', 1318, 298], ['faq-2-on', 1318, 298], ['faq-3-on', 1318, 298], ['faq-4-on', 1318, 298], ['faq', 1318, 162], ['res', 1386, 580], ['fact', 760, 605], ['ind', 626, 484], ['alert', 862, 515], ['stack', 2568, 670],
  ['b-blue-a', 1000, 576], ['b-blue', 936, 576], ['b-white-a', 600, 176], ['b-glass-a', 600, 176], ['b-', 536, 176], ['type-h', 1690, 210], ['type-c', 329, 102], ['type-r', 1694, 88], ['type-b', 474, 168],
  ['orbit-base', 2880, 3378], ['orbit', 608, 544], ['vs-base', 2880, 1610], ['vs-o', 202, 202], ['vs-n', 1329, 180], ['vs', 1147, 429], ['path-base', 2640, 3400], ['path-line', 12, 2138], ['path', 2640, 228], ['pods-base', 2880, 2150], ['pods', 909, 1364]]
const Pic = ({ src, alt = '', ...rest }) => { const [, w, h] = SIZE.find(([s]) => src.startsWith(s)); return <img src={`${UI}${src}.webp`} alt={alt} width={w} height={h} loading="lazy" decoding="async" {...rest} /> }
const About = ({ name, children }) => <div className="gd-about" data-rise=""><h3>{name}</h3><p className="go-p">{children}</p></div>
/* a question; on a phone its words run over more lines, in a narrower card */
const Ask = ({ n, on = '', ...rest }) => <picture><source media="(max-width: 640px)" srcSet={`${UI}faqp-${n}${on}.webp`} width="1080" height={on ? (n === 4 ? 491 : 431) : 201} /><Pic src={`faq-${n}${on}`} {...rest} /></picture>
/* a card in its two states of the design */
const Flip = ({ src, alt, ...rest }) => <div className="gd-flip" {...rest}><Pic src={src} alt={alt} /><Pic src={`${src}-on`} /></div>
/* a place in a picture of W by H that shows the same place of another picture when it is pointed at */
const spot = (W, H, x, y, w, h, src) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%`, '--src': `url(${UI}${src}.webp)`, '--size': `${(W / w) * 100}% ${(H / h) * 100}%`, '--at': `${(x / (W - w)) * 100}% ${(y / (H - h)) * 100}%` })
/* a click is answered with a ring in the colour of the button */
const hit = ({ currentTarget: el }) => { el.classList.remove('is-hit'); void el.offsetWidth; el.classList.add('is-hit') }
/* where there is no mouse, a tap shows the hover state of a card */
const tap = (e) => { const card = e.target.closest('.gd-flip'); if (!card || matchMedia('(hover: hover)').matches) return; const lit = card.classList.contains('is-lit'); if (!('keep' in e.currentTarget.dataset)) [...e.currentTarget.querySelectorAll('.gd-flip')].forEach((c) => c.classList.remove('is-lit')); card.classList.toggle('is-lit', !lit) }

/* the navigation: a click on an item selects it and opens its mega menu, a second click closes the menu */
function Nav() {
  const [at, setAt] = useState('what'), [open, setOpen] = useState(true)
  /* on a phone a third of the bar is seen: it moves along so that the selected item stands in the middle */
  const i = NAV.findIndex(([id]) => id === at), pan = i < 2 ? 115 : NAV[i][2] + NAV[i][3] / 2 - 240
  const go = (id) => { setOpen(id === at ? !open : true); setAt(id) }
  return (
    <figure className="go-win gd-nav" data-nav="">
      <div className="gd-nav__in">
        <img className="gd-nav__light" src="/case-studies/gloitel-consulting/img/hero-light.webp" alt="" loading="lazy" decoding="async" />
        <div className="gd-nav__bar" style={{ '--pan': pan }}>
          {NAV.map(([id, name]) => <Pic key={id} src={`nav-${id}`} className={id === at ? 'is-on' : undefined} alt={id === at ? `The navigation bar of the website with ${name} selected` : ''} />)}
          {NAV.map(([id, name, x, w, menu]) => <button key={id} type="button" aria-label={name} aria-pressed={id === at} aria-expanded={menu ? id === at && open : undefined} style={{ left: `${x / 14.4}%`, width: `${w / 14.4}%` }} onClick={() => go(id)} />)}
        </div>
        <div className="gd-nav__menus">
          {NAV.filter((n) => n[4]).map(([id, name, , , menu]) => { const on = id === at && open, src = id === 'what' ? 'mega' : `mega-${id}`
            return <div key={id} className={`gd-nav__menu${on ? ' is-on' : ''}`}><Pic src={src} alt={on ? `The open ${name} menu: groups of links, and an illustration on the right` : ''} />{on && menu.flatMap(([x, ...links]) => links.map((w, i) => <i key={`${x}-${i}`} style={spot(1280, 351, x - 20, 88 + 32 * i, w + 24, 26, src)} />))}</div> })}
        </div>
      </div>
    </figure>
  )
}
const Page = ({ kind, name, children }) => <div className="gd-page" data-rise=""><p className="go-k">{kind}</p><h4>{name}</h4><p className="go-p">{children}</p></div>
/* a section of a page, W by H in the design; its layers are placed with their own positions there */
const box = (W, H, x0, y0) => (x, y, w) => ({ left: `${((x - x0) / W) * 100}%`, top: `${((y - y0) / H) * 100}%`, width: `${(w / W) * 100}%` })
/* circle, path and teams without the heading of the section, so that the whole layout is seen at once */
const orbit = box(1300, 1204, 70, 470), versus = box(1440, 848, 0, -24), path = box(1320, 1182, 60, 440), teams = box(1360, 690, 40, 389)

export default function GloitelDesign() {
  const root = useRef(null)
  const [still] = useState(isStill)
  /* the open question (-1: none, null: not yet reached) and the tab; scrolling shows them in use until a visitor clicks */
  const [faq, setFaq] = useState(still ? 0 : null), [tab, setTab] = useState(0), chosen = useRef(false)
  useLayoutEffect(() => (still ? undefined : initDesignMotion(root.current, { ask: () => setFaq((now) => now ?? 0), turn: (i) => { if (!chosen.current) setTab(i) } })), [still])

  return (
    <section className="gc-ds" id="gc-design" ref={root} aria-labelledby="gc-design-title">
      <header className="go-row gd-top">
        <p className="go-k gd-top__k"><b>03</b> / UI/UX design</p>
        <Say as="h2" id="gc-design-title" plain="One Component Set," blue="Many Page Layouts" />
        <p className="go-p" data-rise="">Most of these components belong to the AI Strategy and Consulting page. The other What We Do pages keep their style and arrange it in new ways.</p>
      </header>

      {/* ============ A · the components ============ */}
      <Nav />
      <div className="go-row gd-states">
        <About name="Navigation">One state for every menu item. Click an item in the bar above to select it. All of them except Home and Resources open a mega menu.</About>
        <ul role="img" aria-label="The seven states of the navigation bar: Home, What we do, Industries, Engineering, Resources, About and Career" data-states="">
          {STATES.map(([s, x]) => <li key={s}><Pic src={`state-${s}`} style={{ '--x': `${x}%` }} /></li>)}
        </ul>
      </div>

      <div className="go-row gd-basics">
        <div className="gd-type">
          <About name="Typography">DM Sans throughout, regular for headings and light for text.</About>
          <dl>{TYPE.map(([src, w, use, size, text]) => <div key={src} data-line=""><dt><Pic src={src} alt={text} style={{ '--w': w }} /></dt><dd><b>{use}</b> {size}</dd></div>)}</dl>
        </div>
        <div className="gd-buttons">
          <About name="Buttons and labels">Three button colours, each with or without an arrow. The light travels around the border of a label.</About>
          <ul data-buttons="">{BUTTONS.map(([src, w, alt, glow = 0]) => <li key={src} style={{ '--w': w }}><button type="button" className={`gd-btn gd-${src.slice(0, 4).replace('-', '')}`} onClick={hit}><Pic src={src} alt={alt} style={{ '--g': glow }} /></button></li>)}</ul>
          <div className="gd-label" data-label=""><Pic src="label" alt="A label with a dot and a blue glow around it" />{[1, 2, 3, 4].map((n) => <Pic key={n} src={`label-${n}`} />)}</div>
        </div>
      </div>

      <div className="gd-cards">
        <div className="go-row"><About name="Cards">On hover, the icon and the border turn blue.</About></div>
        <div className="gd-cards__row" data-wave="1" onClick={tap}>{CARDS.map((alt, i) => <Flip key={i} src={`card-${i + 1}`} alt={alt} />)}</div>
      </div>

      <div className="go-row gd-pair">
        <div className="gd-faq">
          <About name="Questions">Click a question to open its answer, and click again to close it.</About>
          <ul data-faq="">{FAQ.map(([q, a], i) => { const on = i === faq
            return <li key={q} className={on ? 'is-open' : undefined}><button type="button" aria-expanded={on} onClick={() => setFaq(on ? -1 : i)}><Ask n={i + 1} on="-on" alt={on ? `${q} ${a}` : ''} /><Ask n={i + 1} className="gd-faq__shut" alt={on ? '' : q} /></button></li> })}</ul>
        </div>
        <div className="gd-alerts">
          <About name="Alerts">Error, warning and success, each coloured on hover.</About>
          <div data-wave="3" data-keep="" onClick={tap}>{ALERTS.map(([src, alt]) => <Flip key={src} src={src} alt={alt} />)}</div>
        </div>
      </div>

      <div className="gd-blocks">
        <div className="go-row"><About name="Content blocks">Resources, engagement details and industries each have a layout of their own.</About></div>
        <div className="gd-blocks__a" data-wave="0" onClick={tap}>
          <Flip src="res" alt="Resource card: title, text and a View Case Study link on the left, an illustration on the right" />
          <Flip src="fact-1" alt="Engagement detail: Duration, Focused 3 to 4 week engagement" /><Flip src="fact-4" alt="Engagement detail: Output, Decision-ready AI roadmap" />
        </div>
        <div className="gd-blocks__b" data-wave="1" onClick={tap}>{INDUSTRIES.map((name, i) => <Flip key={name} src={`ind-${i + 1}`} alt={`Industry tile: ${name}`} />)}</div>
      </div>

      <div className="gd-stack">
        <div className="go-row"><About name="Technology stack">Five tabs, and each one brings its own set of tools. Click a tab to switch.</About></div>
        <div className="gd-stack__in" data-stack="">
          {TABS.map(([name], i) => <Pic key={name} src={`stack-${i + 1}`} className={i === tab ? 'is-on' : undefined} alt={i === tab ? `A row of tools with their logos under the tab ${name}` : ''} />)}
          {Array.from({ length: TABS[tab][4] }, (_, i) => <i key={`${tab}-${i}`} style={spot(1284, 335, TABS[tab][3] + 232.8 * i, 133, 200, 162, `stack-${tab + 1}-on`)} />)}
          {TABS.map(([name, x, w], i) => <button key={name} type="button" aria-label={name} aria-pressed={i === tab} style={{ left: `${x / 12.84}%`, width: `${w / 12.84}%` }} onClick={() => { chosen.current = true; setTab(i) }} />)}
        </div>
      </div>

      {/* ============ B · the pages ============ */}
      <div className="gd-pages">
        <div className="gd-pages__light" aria-hidden="true"><img src="/case-studies/gloitel-consulting/img/hero-light.webp" alt="" loading="lazy" decoding="async" /></div>
        <div className="go-row gd-pages__t">
          <p className="go-k" data-rise="">What We Do pages</p>
          <Say as="h3" plain="The Same Style," blue="Arranged Differently" />
          <p className="go-p" data-rise="">The What we do menu lists 17 services. These five sections come from five of their pages.</p>
        </div>

        <div className="go-row gd-show">
          <Page kind="Circular layout" name="UX Research & Strategy">Six research methods sit around one centre.</Page>
          <figure className="go-win gd-win" data-win="r" style={{ '--r': '1300 / 1204', '--z': 1.66, '--fr': '4 / 6.15', '--ox': -33, '--oy': 0 }}>
            <div className="gd-stage" data-orbit="" role="img" aria-label="A section of the UX Research and Strategy page: a dotted circle with six cards around it, from User Interviews to Journey Mapping">
              <Pic src="orbit-base" style={orbit(0, 0, 1440)} />
              {ORBIT.map(([n, x, y, dx, dy]) => <Flip key={n} src={`orbit-${n}`} style={orbit(x, y, 304)} data-x={dx} data-y={dy} />)}
            </div>
          </figure>
        </div>

        <div className="gd-wide">
          <div className="go-row"><Page kind="Comparison" name="Design Systems">Two options face each other, with one line of advice below.</Page></div>
          <figure className="go-win gd-win" data-win="grow" style={{ '--r': '1440 / 848', '--z': 1, '--fr': 'auto', '--ox': 0, '--oy': 0 }}>
            <div className="gd-stage gd-versus" data-versus="" role="img" aria-label="A section of the Design Systems page: Build from scratch on the left, Extend an existing library on the right, and VS between them">
              <Pic src="vs-base" style={versus(0, 0, 1440)} />
              <Pic src="vs-a" style={versus(79.7, 462.9, 521)} /><Pic src="vs-b" style={versus(839.2, 462.9, 521)} /><Pic src="vs-o" style={versus(678, 518, 84)} /><Pic src="vs-n" style={versus(417.7, 690.9, 604)} />
            </div>
          </figure>
        </div>

        <div className="go-row gd-show">
          <Page kind="Numbered path" name="Cloud Migration">Six steps run down one line, from the copy of the old setup to its shutdown.</Page>
          <figure className="go-win gd-win" data-win="r" style={{ '--r': '1320 / 1182', '--z': 1.9, '--fr': '4 / 6.8', '--ox': 0, '--oy': 0 }}>
            <div className="gd-stage" data-path="" role="img" aria-label="A section of the Cloud Migration page: six numbered steps joined by a line">
              <Pic src="path-base" style={path(60, 0, 1320)} />
              <Pic src="path-line" className="gd-path__line" style={path(113, 491, 6)} />
              {[1, 2, 3, 4, 5, 6].map((n) => <Pic key={n} src={`path-${n}`} style={path(60, 257 + 205 * n, 1320)} />)}
            </div>
          </figure>
        </div>

        <div className="gd-wide">
          <div className="go-row"><Page kind="Team plans" name="Fractional Engineering Teams">Three team sizes side by side, with the people in each one listed below.</Page></div>
          <figure className="go-win gd-win" data-win="grow" style={{ '--r': '1360 / 690', '--z': 2.6, '--fr': '4 / 5.27', '--ox': 0, '--oy': 0 }}>
            <div className="gd-stage" data-teams="" role="img" aria-label="A section of the Fractional Engineering Teams page: Starter Pod, Growth Pod and Scale Pod in three columns">
              <Pic src="pods-base" style={teams(0, 0, 1440)} />
              {[78.5, 513.5, 948.5].map((x, i) => <Pic key={x} src={`pods-${i + 1}`} style={teams(x, 423.9, 413)} />)}
            </div>
          </figure>
        </div>

        <div className="gd-wide">
          <div className="go-row"><Page kind="Illustrated steps" name="Generative AI & LLMs">Every step comes with its own picture.</Page></div>
          <figure className="go-win gd-win gd-steps" data-win="grow" style={{ '--r': '1440 / 810', '--z': 1, '--fr': '4 / 5.8', '--ox': 0, '--oy': 0 }}>
            <div className="gd-stage"><picture data-steps=""><source media="(max-width: 640px)" srcSet={`${UI}steps-phone.webp`} width="1104" height="4826" /><img src={`${UI}steps.webp`} srcSet={`${UI}steps-1440.webp 1440w, ${UI}steps.webp 2880w`} sizes="94vw" width="2880" height="3320" alt="A section of the Generative AI page: Use Case Definition, Model Selection and Prototype and Evaluation, each with a dark blue picture beside it" loading="lazy" decoding="async" /></picture></div>
          </figure>
        </div>
      </div>
    </section>
  )
}
