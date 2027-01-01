import { useEffect, useRef, useState } from 'react'
import Button from '../../components/Button'
import { Arrow } from './AbandonedGymShowcase'
import { initSpeedlineSystem } from './speedlineSystemMotion'
import { FIGMA, STEPS, BASE, GROUPS, TYPE, WEIGHTS, GAP, PADDING, RADIUS, OPACITY, WIDTH, SCREEN, TRUCK, CUT } from './speedlineSystemData'
import './speedlineSystem.css'

/* 05 Design system. Only her Figma design system file, in the order in which the file is built: the variable collections, the colours, the type, the other foundations, then the component sets. Nothing from the coded library belongs here; that is Section 06.
   The values are read from the file and drawn by the page. The components are vector exports of her component sets, cut into single variants; nothing is redrawn or recoloured. Made with labs/speedline-work/ds.py and figcut.py. */
const IMG = '/case-studies/speedline-couriers/img/system/'

/* one variant. --u is the size of one Figma pixel on the page, so that everything on a sheet keeps one scale; --pad is the air around the picture for its shadow */
const V = ({ n, alt = '', className = '' }) => {
  const [w, h, pad] = CUT[`v-${n}`]
  return <span className={`sl-v ${className}`} style={{ '--w': w, '--h': h, '--pad': pad }}><img src={`${IMG}v-${n}.webp`} width={w + 2 * pad} height={h + 2 * pad} loading="lazy" decoding="async" alt={alt} /></span>
}
const Head = ({ k, children, text }) => <div className="sl-ds__head"><div><p className="sl-key">{k}</p><h3>{children}</h3></div><p>{text}</p></div>
const Sub = ({ name, children }) => <div className="sl-ds__sub"><h4>{name}</h4><p>{children}</p></div>

const HEX = { 'Base/White': 'ffffff', 'Base/Black': '000000', ...Object.fromEntries(BASE.flatMap(([h, v]) => v.split(' ').map((c, i) => [`${h}/${STEPS[i]}`, c]))) }
const hex = (v) => `#${HEX[v].toUpperCase()}`
const light = (c) => [0, 2, 4].reduce((s, i, n) => s + [0.299, 0.587, 0.114][n] * parseInt(c.slice(i, i + 2), 16), 0) > 150
const on = (v) => (light(HEX[v]) ? 'is-light' : undefined)
const short = (v) => v.replace('Base/', '')
const steps = (family) => STEPS.map((s) => `${family}/${s}`)

/* ---------- where the base colours are used, read from the two semantic palettes ---------- */
const BLUE = {
  50: 'Bar track and card icon ground', 100: 'Info background, selected text', 200: 'Toggle handle in Dark', 300: 'Info text in Dark', 400: 'Links in Dark', 500: 'Focus and selected border in Dark',
  600: 'The logo and card icons. Main action in Dark', 700: 'The main action: buttons, checkboxes, toggles, links, focus and selection', 800: 'Hovered buttons', 900: 'Pressed buttons', 950: 'Card icon ground in Dark',
}
const STATUS = [
  ['Success', 'Green', { 500: ['Completed steps, status tags, indicators and positive trends', 5], 600: ['Success button', 2.2] }],
  ['Warning', 'Orange', { 400: ['Warning button', 2.2], 500: ['Status tags, indicators, warning icons and negative trends', 5] }],
  ['Error', 'Red', { 500: ['The same errors in Dark', 2.2], 600: ['Error buttons, borders and messages, status tags and indicators', 5] }],
]
const NEUTRAL = { 'Base/White': 'Cards, headers and fields', 50: 'Page. Main text in Dark', 100: 'Hovered surfaces', 200: 'Borders and dividers', 300: 'Pressed surfaces', 400: 'Placeholder and disabled text', 500: 'Tertiary text', 600: 'Disabled text in Dark', 700: 'Secondary text', 800: 'Raised surfaces in Dark', 900: 'Main text', 950: 'Page in Dark', 'Base/Black': 'Cards, headers and fields in Dark' }
const GREYS = [['Slate', 'Disabled buttons'], ['Gray', 'Tab bar, inactive status'], ['Zinc', 'Base value only'], ['Stone', 'Base value only']]
const MORE = [
  ['Yellows and greens', 'Yellow marks highlighted text. The others are base values.', ['Amber', 'Yellow', 'Lime', 'Emerald']],
  ['Teals and blues', 'Base values beside the brand blue.', ['Teal', 'Cyan', 'Sky', 'Indigo']],
  ['Purples and pinks', 'Purple marks visited links. The others are base values.', ['Violet', 'Purple', 'Fuchsia', 'Pink', 'Rose']],
]

/* ---------- the roles of Semantic Palette 2, each drawn as what it is ---------- */
const ROLES = GROUPS.filter((g) => g[1] === 1)
const WHAT = { Text: 'From main text to placeholder.', Surface: 'Page, cards and layers.', Border: 'Lines around cards and fields.', Icon: 'The same order as text.', Feedback: 'Background, text, icon and border for each message.', Interaction: 'What appears while someone is using the screen.' }
const KEYS = ['Success', 'Error', 'Warning', 'Info']
function Roles({ name, rows, mode }) {
  const c = (r) => r[mode + 1], css = (v) => `#${HEX[v]}`
  if (name === 'Text') return <ul className="sl-ro__text">{rows.map((r) => <li key={r[0]}><b className={r[0] === 'On-Primary' ? 'is-chip' : undefined} style={{ color: css(c(r)) }}>{r[0]}</b><small>{short(c(r))}</small></li>)}</ul>
  if (name === 'Surface') return <ul className="sl-ro__tiles">{rows.map((r) => <li key={r[0]} className={on(c(r))} style={{ background: css(c(r)) }}><b>{r[0]}</b><small>{short(c(r))}</small></li>)}</ul>
  if (name === 'Border') return <ul className="sl-ro__tiles is-border">{rows.map((r) => <li key={r[0]} style={{ borderColor: css(c(r)) }}><b>{r[0]}</b><small>{short(c(r))}</small></li>)}</ul>
  if (name === 'Icon') return <ul className="sl-ro__icons">{rows.map((r) => <li key={r[0]}><svg viewBox="236 56 20 20" className={r[0] === 'On-Primary' ? 'is-chip' : undefined} style={{ stroke: css(c(r)) }} aria-hidden="true"><path d={TRUCK} /></svg><b>{r[0]}</b><small>{short(c(r))}</small></li>)}</ul>
  if (name === 'Feedback') return <ul className="sl-ro__fb">{KEYS.map((k) => { const [bg, text, icon, border] = ['Background', 'Text', 'Icon', 'Border'].map((p) => c(rows.find((r) => r[0] === `${k} / ${p}`))); return <li key={k} style={{ background: css(bg), borderColor: css(border), color: css(text) }}><b><i style={{ background: css(icon) }} />{k}</b><dl>{[['Background', bg], ['Text', text], ['Icon', icon], ['Border', border]].map(([a, v]) => <div key={a}><dt>{a}</dt><dd>{v}</dd></div>)}</dl></li> })}</ul>
  return <ul className="sl-ro__int">{rows.map((r) => <li key={r[0]}><i style={{ background: css(c(r)) }} /><b>{r[0]}</b><small>{short(c(r))}</small></li>)}</ul>
}

/* ---------- the 193 component colours: pick a component, see its colours in both modes ---------- */
const PARTS = GROUPS.filter((g) => g[1] === 0)
function ComponentColours() {
  const [at, setAt] = useState(0), [name, , rows] = PARTS[at]
  return (
    <div className="sl-cc">
      <fieldset className="sl-cc__list"><legend>Component</legend>{PARTS.map(([g, , r], i) => <label key={g}><input type="radio" name="sl-cc" checked={i === at} onChange={() => setAt(i)} /><span>{g}<small>{r.length}</small></span></label>)}</fieldset>
      <label className="sl-cc__pick"><span>Component</span><select value={at} onChange={(e) => setAt(+e.target.value)}>{PARTS.map(([g, , r], i) => <option key={g} value={i}>{`${g} (${r.length})`}</option>)}</select></label>
      <ul className="sl-cc__set" aria-label={`The ${rows.length} colours of the component ${name}, in Light and in Dark`}>
        {rows.map(([t, a, b]) => <li key={t}><span aria-hidden="true"><i style={{ background: `#${HEX[a]}` }} /><i style={{ background: `#${HEX[b]}` }} /></span><p><b>{t}</b><small>{short(a)} in Light, {short(b)} in Dark</small></p></li>)}
      </ul>
    </div>
  )
}

/* ---------- the component sets ---------- */
const S5 = ['Hovered', 'Focused', 'Pressed', 'Disabled']
const five = (first) => [first, ...S5]
const Cat = ({ name, text, sets, children }) => (
  <div className="sl-ct">
    <div className="sl-ct__head"><h4>{name}</h4><p>{text}</p><dl>{sets.map(([n, count, props]) => <div key={n}><dt>{n}<span>{count}</span></dt><dd>{props}</dd></div>)}</dl></div>
    {children}
  </div>
)
const States = ({ title, names, children, className = '' }) => <div className={`sl-mx ${className}`}>{title && <T>{title}</T>}{children}<p className="sl-mx__cap" aria-hidden="true">{names.map((n) => <span key={n}>{n}</span>)}</p></div>
const Cap = ({ children }) => <p className="sl-cap">{children}</p>
const T = ({ children }) => <p className="sl-t">{children}</p>

/* ---------- one component and its variables. y and x: where the line meets the card, in Figma pixels of the 367 x 145 card ---------- */
const ANATOMY = [
  ['Neutral/900', 'Title, H3 Regular', 'l', 35, 20], ['Neutral/900', 'Value, H3 Medium', 'l', 89, 20], ['Green/500', 'Trend, H5 Regular', 'l', 116, 20],
  ['Base/White', 'Card background', 'r', 22, 1], ['Blue/50', 'Icon container', 'r', 60, 20], ['Blue/600', 'Icon', 'r', 84, 32], ['rounded-3xl', '24 px corner', 'r', 138, 6],
]
const SPACES = [['p-5', [0, 0, 20, 145]], ['p-5', [347, 0, 20, 145]], ['gap-7', [20, 48, 196, 28]], ['gap-1,5', [20, 102, 196, 6]]]
const box = ([x, y, w, h]) => ({ left: `${(x / 367) * 100}%`, top: `${(y / 145) * 100}%`, width: `${(w / 367) * 100}%`, height: `${(h / 145) * 100}%` })

export default function SpeedlineSystem() {
  const root = useRef(null)
  useEffect(() => initSpeedlineSystem(root.current), [])

  return (
    <section className="sl-ds" id="sl-system" aria-labelledby="sl-ds-h" ref={root}>
      <p className="sl-label sl-ds__label"><span>05</span> Design system</p>
      <div className="sl-ds__top">
        <h2 id="sl-ds-h">The design system, built on <em>variables in&nbsp;Figma.</em></h2>
        <p>One Figma file holds 620 variables in five collections, ten text styles and 29 component sets. It is read here in the order it was built, from raw values to finished components.</p>
      </div>

      {/* ---------- variable architecture ---------- */}
      <div className="sl-ar" data-arch="">
        <p className="sl-ar__cols" aria-hidden="true"><span>Raw values</span><span>Names that point to them</span><span>Where they end up</span></p>
        <div className="sl-ar__base"><p className="sl-ar__n">244</p><h3>Base palette</h3><p>Every colour as a plain value: white, black and 22 families in eleven steps. One mode.</p><p className="sl-ar__eg"><span>Blue/700</span><span>#1D4ED8</span></p></div>
        <p className="sl-ar__line is-s1" /><p className="sl-ar__line is-s2" />
        {[['is-a', 193, 'Semantic Palette (Color palette)', 'Colours named after a component and its state, in 21 groups.', 'Button / Primary / Background / Active', 'Blue/700', 'Blue/600'], ['is-b', 50, 'Semantic Palette 2', 'Colours named after a role: text, surface, border, icon, feedback and interaction.', 'Text / Primary', 'Neutral/900', 'Neutral/50']].map(([k, n, name, text, eg, a, b]) => (
          <div key={k} className={`sl-ar__sem ${k}`}>
            <div><p className="sl-ar__n">{n}</p><div><h3>{name}</h3><p>{text}</p></div></div>
            <p className="sl-ar__token">{eg}</p>
            <div className="sl-ar__modes"><p className="is-light"><span>Light</span><i style={{ background: `#${HEX[a]}` }} />{a}</p><p><span>Dark</span><i style={{ background: `#${HEX[b]}` }} />{b}</p></div>
          </div>
        ))}
        <p className="sl-ar__line is-colour"><span>Colours</span></p>
        <div className="sl-ar__plain is-size"><p className="sl-ar__n">83</p><div><h3>Foundation tokens</h3><p>Gap, padding, corner radius, opacity and maximum width. One mode.</p></div></div>
        <p className="sl-ar__line is-size"><span>Spacing and corners</span></p>
        <div className="sl-ar__plain is-type"><p className="sl-ar__n">50</p><div><h3>Typography</h3><p>Font, size, weight, line height and letter spacing. One mode.</p></div></div>
        <p className="sl-ar__line is-t1" />
        <div className="sl-ar__plain is-styles"><p className="sl-ar__n">10</p><div><h3>Text styles</h3><p>H1 to H6, each made of five typography variables.</p></div></div>
        <p className="sl-ar__line is-t2" />
        <div className="sl-ar__end"><div aria-hidden="true"><V n="card-1" /><V n="profile" /><div><V n="btn-p-active" /><V n="btn-s-active" /></div><V n="st" /><div><V n="sp-3" /><div>{['info', 'success', 'warning', 'error'].map((s) => <V key={s} n={`id-${s}`} />)}</div></div></div><div><p className="sl-ar__n">29</p><div><h3>Component sets</h3><p>361 variants, from a single tag to a whole table.</p></div></div></div>
      </div>

      {/* ---------- colour variables ---------- */}
      <div className="sl-ds__part">
        <Head k="Colour variables" text="Blue carries the brand and every main action. Green, orange and red report a status. The greys build surfaces, lines and text.">The base palette, <em>sorted by what each colour&nbsp;does.</em></Head>
        <Sub name="Brand and action">Blue. Info messages use the same scale.</Sub>
        <ul className="sl-bl" data-blue="">{steps('Blue').map((v, i) => <li key={v} className={`${on(v) || ''}${STEPS[i] === 700 ? ' is-main' : ''}`} style={{ background: `#${HEX[v]}` }}><b>{STEPS[i]}</b><span>{hex(v)}</span><p>{BLUE[STEPS[i]]}</p></li>)}</ul>

        <div className="sl-stt" data-status="">{STATUS.map(([name, family, use]) => (
          <div key={family}><Sub name={name}>{family}</Sub><ul className="sl-sc">{steps(family).map((v, i) => { const u = use[STEPS[i]]; return <li key={v} className={`${on(v) || ''}${u ? ' is-main' : ''}`} style={{ background: `#${HEX[v]}`, '--g': u ? u[1] : 1 }}><b>{STEPS[i]}</b>{u && <p>{u[0]}</p>}<span>{hex(v)}</span></li> })}</ul></div>
        ))}</div>

        <div className="sl-ne" data-neutral="">
          <div className="is-lead"><Sub name="Neutral">Surfaces, lines and text, from white to black</Sub><ul className="sl-sc">{['Base/White', ...steps('Neutral'), 'Base/Black'].map((v) => <li key={v} className={on(v)} style={{ background: `#${HEX[v]}` }}><b>{v.split('/')[1]}</b><p>{NEUTRAL[v] || NEUTRAL[v.split('/')[1]]}</p><span>{hex(v)}</span></li>)}</ul></div>
          {GREYS.map(([family, text]) => <div key={family}><Sub name={family}>{text}</Sub><ul className="sl-sc">{steps(family).map((v, i) => <li key={v} className={on(v)} style={{ background: `#${HEX[v]}` }}><b>{STEPS[i]}</b><span>{hex(v)}</span></li>)}</ul></div>)}
        </div>

        <div className="sl-mo" data-more="">{MORE.map(([name, text, families]) => (
          <div key={name}><Sub name={name}>{text}</Sub><div className="sl-mo__in"><p className="sl-mo__steps" aria-hidden="true"><span />{STEPS.map((s) => <span key={s}>{s}</span>)}</p>{families.map((f) => <p key={f}><b>{f}</b>{steps(f).map((v) => <span key={v} className={on(v)} style={{ background: `#${HEX[v]}` }}>{HEX[v].toUpperCase()}</span>)}</p>)}</div></div>
        ))}</div>
      </div>

      {/* ---------- semantic colours ---------- */}
      <div className="sl-ds__part">
        <Head k="Semantic Palette 2" text="50 variables named after a role. Each one points to a base colour once for Light and once for Dark, so a role keeps its name when the mode changes.">One role, <em>a colour for each&nbsp;mode.</em></Head>
        <div className="sl-ro" data-roles="">
          <p className="sl-ro__modes" aria-hidden="true"><span /><span>Light</span><span>Dark</span></p>
          {ROLES.map(([name, , rows]) => <div key={name} className="sl-ro__row"><div className="sl-ro__tx"><h4>{name}<span>{rows.length}</span></h4><p>{WHAT[name]}</p></div>{[0, 1].map((m) => <div key={m} className={m ? 'is-dark' : 'is-day'} role="group" aria-label={`${name} in ${m ? 'Dark' : 'Light'}`}><Roles name={name} rows={rows} mode={m} /></div>)}</div>)}
        </div>
      </div>
      <div className="sl-ds__part is-near">
        <Head k="Semantic Palette (Color palette)" text="193 variables in 21 groups. The left half of each sample is Light, the right half is Dark. Choose a component to see its colours.">Every component has <em>its own colour&nbsp;names.</em></Head>
        <ComponentColours />
      </div>

      {/* ---------- typography ---------- */}
      <div className="sl-ds__part">
        <Head k="Typography variables" text="Each style joins a font name, a size, a weight, a line height and a letter spacing. The samples are texts from the components, drawn at one and a half times their size.">Lufga, set in <em>ten text&nbsp;styles.</em></Head>
        <ul className="sl-tw" aria-label="The four weights: Light, Regular, Medium and Semi Bold">{WEIGHTS.map((t) => <li key={t.text}><svg viewBox={`${t.x} -760 ${t.w} 980`} style={{ '--w': t.w }} role="img" aria-label={t.text}><path d={t.d} /></svg></li>)}</ul>
        <div className="sl-tx" role="table" aria-label="The ten text styles" data-type="">
          <p role="row"><span role="columnheader">Style</span><span role="columnheader">Sample</span><span role="columnheader">Size</span><span role="columnheader">Weight</span><span role="columnheader">Line height</span><span role="columnheader">Spacing</span><span role="columnheader">Used for</span></p>
          {TYPE.map((t) => <p role="row" key={t.style + t.weight}><span role="cell"><b>{t.style}</b></span><span role="cell"><svg viewBox={`${t.x} -760 ${t.w} 980`} style={{ '--w': t.w, '--s': t.size }} role="img" aria-label={t.text}><path d={t.d} /></svg></span><span role="cell">{t.size} px</span><span role="cell">{t.weight}</span><span role="cell">Auto</span><span role="cell">0</span><span role="cell">{t.used}</span></p>)}
        </div>
      </div>

      {/* ---------- the other foundations ---------- */}
      <div className="sl-ds__part sl-fo">
        <div className="sl-fo__head"><p className="sl-key">Foundation tokens</p><h3>Spacing, corners and opacity, <em>drawn at their real&nbsp;size.</em></h3><p>The same small set of numbers decides the gaps, the padding and the corners of each component.</p></div>
        <figure className="sl-fo__gap" data-bars=""><ul>{GAP.map(([n, v]) => <li key={n}><i style={{ height: v }} /><b>{n}</b><span>{v}</span></li>)}</ul><figcaption><h4>Gap</h4><p>25 steps, from 0 to 256 pixels</p></figcaption></figure>
        <figure className="sl-fo__rad"><figcaption><h4>Border radius</h4></figcaption><ul>{RADIUS.filter(([n]) => n !== '3xl 2').map(([n, v]) => <li key={n}><i style={{ borderTopLeftRadius: v }} /><b>{n}</b><span>{v}</span></li>)}</ul></figure>
        <figure className="sl-fo__pad" data-bars=""><figcaption><h4>Padding</h4></figcaption><ul>{PADDING.map(([n, v]) => <li key={n}><i style={{ height: v }} /><span>{v}</span></li>)}</ul></figure>
        <figure className="sl-fo__op"><figcaption><h4>Opacity</h4></figcaption><ul>{OPACITY.map((v) => <li key={v}><i style={{ opacity: v / 100 }} /><span>{v}</span></li>)}</ul></figure>
        <figure className="sl-fo__max" data-bars=""><figcaption><h4>Maximum width</h4></figcaption><ul>{[...WIDTH, ...SCREEN.map(([n, v]) => [`screen-${n}`, v])].map(([n, v]) => <li key={n}><i style={{ height: v / 12 }} /><b>{n}</b><span>{v}</span></li>)}</ul></figure>
        <div className="sl-fo__last"><h4>Shadow</h4><div className="sl-fo__sh"><figure><V n="btn-pc" alt="The primary capsule button with its shadow" /><figcaption><b>Primary Shadow</b><span>4 px right, 4 px down, 10.9 px blur, black at 25%</span></figcaption></figure><figure><V n="ib-l-active" alt="The icon button with its shadow" /><figcaption><b>Secondary Shadow</b><span>4 px right, 4 px down, 10.9 px blur, black at 15%</span></figcaption></figure></div></div>
      </div>

      {/* ---------- components ---------- */}
      <div className="sl-ds__part">
        <Head k="Components" text="The dashboard card with the variables behind each of its parts. The blue areas are its padding and its gaps.">Each part of a component <em>reads a&nbsp;variable.</em></Head>
        <div className="sl-an" data-anatomy="">
          <div className="sl-an__card"><V n="card-1" alt="The dashboard card Active Shipments, with a title, a value, a trend and an icon" />{SPACES.map(([n, b], i) => <i key={i} aria-hidden="true" style={box(b)}><small>{n}</small></i>)}</div>
          <ul>{ANATOMY.map(([v, t, side, y, x]) => <li key={v + t} className={`is-${side}`} style={{ '--y': y / 145, '--x': x / 367 }}><b>{v}</b><span>{t}</span></li>)}</ul>
        </div>
      </div>

      <div className="sl-ds__part sl-cs">
        <Head k="Component sets" text="Grouped by the job they do on the dashboard. Each set holds all of its variants, so a designer picks a state instead of drawing it.">29 sets, <em>361 ready&nbsp;variants.</em></Head>

        <Cat name="Actions" text="One blue action, one quiet action and a round button for icons." sets={[['Button', 38, 'Type, State, Shape, Feedback, Size, Icon, Text'], ['Icon Button', 10, 'State, Size, Icon']]}>
          <div className="sl-sh is-act" data-sheet="">
            <div className="sl-act__big"><T>Button, large</T>{[['pc', 'Primary, Capsule'], ['sc', 'Secondary, Capsule'], ['pr', 'Primary, Rectangle'], ['sr', 'Secondary, Rectangle']].map(([n, t]) => <figure key={n}><V n={`btn-${n}`} alt={`Button: ${t}`} /><Cap>{t}</Cap></figure>)}</div>
            <States title="Button, small, by state" names={five('Active')}>{['p', 's'].flatMap((t) => five('Active').map((s) => <V key={t + s} n={`btn-${t}-${s.toLowerCase()}`} alt={`${t === 'p' ? 'Primary' : 'Secondary'} button, small, ${s.toLowerCase()}`} />))}</States>
            <States title="Button, small, by feedback" names={['Info', 'Success', 'Warning', 'Error']} className="is-four">{['info', 'success', 'warning', 'error'].map((s) => <V key={s} n={`btn-${s}`} alt={`Primary button, ${s} feedback`} />)}</States>
            <States title="Icon Button, large and small" names={five('Default')} className="is-round">{five('Default').map((s, i) => { const k = i ? s.toLowerCase() : 'active'; return <span key={s}><V n={`ib-l-${k}`} alt={`Icon button, large, ${s.toLowerCase()}`} /><V n={`ib-s-${k}`} alt={`Icon button, small, ${s.toLowerCase()}`} /></span> })}</States>
          </div>
        </Cat>

        <Cat name="Form inputs" text="Fields and controls for shipments, vehicles and sign in." sets={[['Input field', 16, 'Type, State, Icons before and after, Texts'], ['Search bar', 16, 'State, Icon after'], ['Text field', 8, 'State, Label, Supporting text'], ['Checkboxes', 20, 'Type, Checked, State'], ['Radio buttons', 10, 'Selected, State'], ['Toggle', 10, 'Type, State']]}>
          <div className="sl-sh is-form" data-sheet="">
            <div className="sl-frm__in">{[['f', 'Filled'], ['o', 'Outlined']].map(([t, type]) => <div key={t}><T>Input field, {type}</T>{['Default', 'Focused', 'Typing', 'Error'].map((s) => <div key={s}><V n={`in-${t}-${s.toLowerCase()}`} alt={`Input field, ${type.toLowerCase()}, ${s.toLowerCase()}`} /><Cap>{s}</Cap></div>)}</div>)}</div>
            <div className="sl-frm__two">
              <div className="sl-frm__se"><T>Search bar</T>{['Default', 'Typing', 'Filled', 'Error'].map((s) => <div key={s}><V n={`se-${s.toLowerCase()}`} alt={`Search bar, ${s.toLowerCase()}`} /><Cap>{s}</Cap></div>)}</div>
              <div className="sl-frm__ctl">
                {[['Checkboxes', ['cb-p1', 'cb-p0', 'cb-e1', 'cb-e0'], 'checked, unchecked, checked with error and unchecked with error'], ['Radio buttons', ['ra-1', 'ra-0'], 'selected and not selected'], ['Toggle', ['tg-p', 'tg-s'], 'primary and success']].map(([n, rows, what]) => <div key={n}><T>{n}</T>{rows.map((r, i) => <V key={r} n={r} alt={i ? '' : `${n}: ${what}, each enabled, hovered, focused, pressed and disabled`} />)}</div>)}
                <p className="sl-mx__cap" aria-hidden="true">{five('Enabled').map((n) => <span key={n}>{n}</span>)}</p>
              </div>
            </div>
            <div className="sl-frm__tf"><T>Text field</T><V n="tf" alt="Text field with its label, a placeholder and a supporting text" /></div>
          </div>
        </Cat>

        <Cat name="Navigation" text="The header, a side menu in three forms, tabs and page controls." sets={[['Navigation bar Menu', 15, 'State, Type, Menu Type, Icon'], ['Side Navigation Bar', 34, 'Frame, Number of icons or sub menus'], ['Tab bars', 12, 'State, Active'], ['Pagination', 5, 'State, Page Number'], ['Header', 1, 'Search bar, Icon Button, Profile Avatar']]}>
          <div className="sl-sh is-nav" data-sheet="">
            <figure className="sl-nv__head"><V n="header" alt="The dashboard header: logo, greeting, search bar, notification button and profile" /></figure>
            <div className="sl-nv__side"><T>Side Navigation Bar</T>{[['navc', 'Collapsed'], ['nave', 'Expanded'], ['navs', 'Expanded, sub menu']].map(([n, t]) => <figure key={n}><V n={n} alt={`Side navigation, ${t.toLowerCase()}`} /><Cap>{t}</Cap></figure>)}</div>
            <div className="sl-nv__rest">
              <div className="sl-nv__menu"><T>Navigation bar Menu</T>{five('Default').map((s) => <div key={s}><Cap>{s}</Cap>{['c', 'e', 's'].map((t) => <V key={t} n={`nm-${t}-${s.toLowerCase()}`} alt={`Menu item, ${{ c: 'collapsed', e: 'expanded', s: 'sub menu' }[t]}, ${s.toLowerCase()}`} />)}</div>)}</div>
              <div className="sl-nv__tabs"><T>Tab bars, by active tab</T>{['First', 'Second', 'Third'].map((s, i) => <div key={s}><Cap>{s}</Cap><V n={`tab-${i + 1}`} alt={`Tab bar, ${s.toLowerCase()} tab active`} /></div>)}</div>
            </div>
            <States title="Pagination" names={five('Default')} className="is-page">{five('Default').map((s) => <V key={s} n={`pg-${s.toLowerCase()}`} alt={`Pagination, ${s.toLowerCase()}`} />)}</States>
          </div>
        </Cat>

        <Cat name="Status and feedback" text="Five status colours with one meaning everywhere, and two ways to show progress." sets={[['Stepper', 17, 'Progress. State and Type for single steps'], ['Process bar', 11, 'Process, from 0% to 100%'], ['Status Tag', 5, 'Type'], ['Tags', 5, 'Type, Text'], ['Indicators', 10, 'State, Size, Text']]}>
          <div className="sl-sh is-stat" data-sheet="">
            <div className="sl-stp" data-steps=""><T>Stepper, by progress</T>{'1234567'.split('').map((n) => <figure key={n}><V n={`sp-${n}`} alt={n === '1' ? 'The stepper of a delivery in seven variants, from no step reached to all five completed' : ''} /><Cap>Step {n}</Cap></figure>)}</div>
            <div className="sl-stb"><T>Process bar</T>{['0', '20', '40', '60', '80', '100'].map((n) => <V key={n} n={`pb-${n}`} alt={`Process bar at ${n} percent`} />)}</div>
            <States names={['Info', 'Error', 'Warning', 'Success', 'Inactive']} className="is-tags"><div><T>Status Tag</T><V n="st" alt="Status tags: info, error, warning, success and inactive" /></div><div><T>Tags</T><V n="tag" alt="Tags: info, error, warning, success and inactive" /></div><div><T>Indicators</T><div className="sl-mx__row">{['info', 'error', 'warning', 'success', 'inactive'].map((s) => <V key={s} n={`id-${s}`} alt={`Indicator, ${s}`} />)}</div></div></States>
          </div>
        </Cat>

        <Cat name="Data display" text="Four cards for the key numbers, a table built from smaller parts and six charts." sets={[['Cards', 4, 'Type'], ['Table parts', 4, 'Table Header, Table Header Row, Table Row, Pagination Row'], ['Profile Avatar', 4, 'State, Name, Role'], ['Chart cards', 6, 'A map, a line, two rings, bars and a list']]}>
          <div className="sl-sh is-table" data-sheet=""><figure><T>Table Header</T><V n="thead" alt="Table Header: title, description and three buttons" /></figure><figure><T>Table Header Row and Table Rows</T><V n="table" alt="Table Header Row with five Table Rows below it, each with a status tag and the actions view, edit and delete" /></figure><figure><T>Pagination Row</T><V n="prow" alt="Pagination Row: showing 1 to 5 of 50 records" /></figure></div>
          <div className="sl-wl" data-wall="">
            <T>Cards, by type</T>
            <div>{[['card-1', 'Card: Active Shipments'], ['card-2', 'Card: On-Time Delivery'], ['card-3', 'Card: Delayed Routes'], ['card-4', 'Card: Fleet Utilization']].map(([n, t]) => <V key={n} n={n} alt={t} />)}</div>
            <T>Chart cards</T>
            <div>{[['live', 'Live Fleet Overview, a map with one route'], ['trends', 'Delivery Trends, a line chart'], ['fleet', 'Fleet Status, a ring chart']].map(([n, t]) => <V key={n} n={n} alt={t} />)}</div>
            <div>{[['upcoming', 'Upcoming Deliveries, a list with status tags'], ['zones', 'Top Delayed Zones, a bar chart'], ['reasons', 'Delay Reasons, a ring chart']].map(([n, t]) => <V key={n} n={n} alt={t} />)}</div>
          </div>
        </Cat>

        <Cat name="Icons and layout" text="One set of icons, drawn once for each mode, and dividers in four lengths." sets={[['Icons', 102, 'Mode, 51 icons in Light and 51 in Dark'], ['Dividers', 4, 'Size']]}>
          <div className="sl-ic" data-icons=""><div><Cap>Mode: Light</Cap><V n="icons-light" alt="The 51 icons in Light, such as route, truck, box, location and calendar" /></div><div><Cap>Mode: Dark</Cap><V n="icons-dark" alt="The same 51 icons in Dark" /></div></div>
          <ul className="sl-dv">{[['Small', 526], ['Medium', 716], ['Large', 1488], ['Extra Large', 1511]].map(([n, v]) => <li key={n} style={{ '--v': v / 1511 }}><b>{n}</b><span>{v} px</span></li>)}</ul>
        </Cat>
      </div>

      {/* ---------- the link ---------- */}
      <div className="sl-ds__go">
        <h3>The complete design system <em>is open to view in&nbsp;Figma.</em></h3>
        <p>All variables, styles and component sets of the dashboard are in the file.</p>
        <Button as="a" href={FIGMA} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" iconTrailing={<Arrow />}>Explore Figma Design System</Button>
      </div>
    </section>
  )
}
