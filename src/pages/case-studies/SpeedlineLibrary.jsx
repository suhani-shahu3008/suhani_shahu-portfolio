import { useEffect, useRef, useState } from 'react'
import Button from '../../components/Button'
import { Arrow } from './AbandonedGymShowcase'
import { initSpeedlineLibrary } from './speedlineLibraryMotion'
import { STORYBOOK, PROPS, MORE, START, STATES, SMALL, CARDS, FIVE, SELECT, TYPES, LABELS, EIGHT, MENU, TABS, TRUCKS, STAGES, LINES, ICONS, CUT } from './speedlineLibraryData'
import './speedlineLibrary.css'

/* 06 Coded component library. Only the published Storybook, in the order of its own sidebar: what the library is, then its groups with their components, and for each component the variants and states that its controls offer.
   Everything from the Figma file belongs to Section 05; here Figma is only named. Every picture is a component of the Storybook, set through its own controls in the dark theme and photographed without a background (labs/speedline-work/sbv.mjs and lib2.py); nothing is redrawn or recoloured.
   Left out on purpose: the map, which is an empty grey box in the Storybook, and the drivers' names of the table rows, which are set to "Unassigned" through the same control. */
const IMG = '/case-studies/speedline-couriers/img/library/'
const Pic = ({ name, widths, sizes = '50vw', alt, ...more }) => <img src={`${IMG}${name}-${widths.at(-1)}.webp`} srcSet={widths.length > 1 ? widths.map((x) => `${IMG}${name}-${x}.webp ${x}w`).join(', ') : undefined} sizes={widths.length > 1 ? sizes : undefined} loading="lazy" decoding="async" alt={alt} {...more} />

/* one variant. --u is the size of one Storybook pixel on the page, so that the variants of a component keep one scale */
const K = ({ n, alt = '', className = '' }) => {
  const [w, h, pad] = CUT[n]
  return <span className={`sl-k ${className}`} style={{ '--w': w, '--h': h, '--pad': pad }}><img src={`${IMG}c-${n}.webp`} width={w + 2 * pad} height={h + 2 * pad} loading="lazy" decoding="async" alt={alt} /></span>
}
/* wide pictures are cut into their parts on a phone, so that the words stay readable: [from, to] in Storybook pixels */
const Parts = ({ n, at }) => at.map(([from, to]) => <span key={from} className="sl-pc" aria-hidden="true" style={{ '--from': from, '--to': to }}><K n={n} /></span>)
const Group = ({ name, text, list, children }) => (
  <div className="sl-gr">
    <div className="sl-gr__head"><h3>{name}</h3><p>{text}</p><ul aria-label={`Components in the group ${name}`}>{list.map((x) => <li key={x}>{x}</li>)}</ul></div>
    {children}
  </div>
)
/* one component: what it is, its controls in the Storybook, and its variants */
const Comp = ({ name, text, controls, wide, children }) => (
  <div className={`sl-cp${wide ? ' is-wide' : ''}`}>
    <div className="sl-cp__tx"><h4>{name}</h4><p>{text}</p>{controls && <p className="sl-cp__ctl"><span>Controls</span> {controls}</p>}</div>
    <div className="sl-cp__show">{children}</div>
  </div>
)
/* states next to each other, each with its name below */
const sizes = (names) => [...new Set(names.map((n) => CUT[n][0]))].join(' ')
const Row = ({ items, of, cols, className = '' }) => <ul className={`sl-st ${className}`} style={{ '--n': cols }} data-w={sizes(items.map(([, n]) => n))} data-row="">{items.map(([label, n]) => <li key={n} className={`is-${label.toLowerCase().replace(' ', '-')}`}><K n={n} alt={`${of}, ${label.toLowerCase()}`} /><span aria-hidden="true">{label}</span></li>)}</ul>
/* a table of variants: one row for each variant, one column for each state or type */
const Matrix = ({ rows, cols, label }) => (
  <div className="sl-mt" role="table" aria-label={label} data-matrix="">
    <p role="row" className="sl-mt__cols"><span role="columnheader" aria-label="Variant" />{cols.map(([name]) => <span role="columnheader" key={name}>{name}</span>)}</p>
    {rows.map(([name, controls, variants]) => (
      <div role="rowgroup" key={name}>
        <div className="sl-mt__name"><h4>{name}</h4><p className="sl-cp__ctl"><span>Controls</span> {controls}</p></div>
        {variants.map(([variant, n]) => <p role="row" key={n}><span role="rowheader">{variant}</span>{cols.map(([state, file]) => { const f = CUT[`${n}-${file}`] ? file : 'default'; return <span role="cell" key={state}><K n={`${n}-${f}`} alt={`${name}${variant && `, ${variant.toLowerCase()}`}, ${f}`} /></span> })}</p>)}
      </div>
    ))}
  </div>
)

/* the whole interface. Three copies of the same picture, each cut to one of its own panels, so that the panels can arrive separately and close into the exact screen */
const Screen = ({ part, alt = '' }) => (
  <picture className={`is-${part}`} aria-hidden={alt ? undefined : 'true'}>
    <source media="(max-width: 900px)" srcSet={`${IMG}ui-mid-1760.webp`} width="1760" height="1800" />
    <img src={`${IMG}ui-wide-2400.webp`} srcSet={[1600, 2400, 3200].map((x) => `${IMG}ui-wide-${x}.webp ${x}w`).join(', ')} sizes="94vw" width="3200" height="1800" loading="lazy" decoding="async" alt={alt} />
  </picture>
)

/* the published Button in its five states, in the setting chosen in the table */
const file = (o, s) => `${IMG}btn/${o.type}${s === 'a' && o.type === 'p' ? o.feedback : 'd'}${o.shape}${o.icon}${o.size}${s}.webp`
const wide = (o, s) => `${((o.size === 'l' ? 544.2 : SMALL[o.icon + s]) / 544.2) * 100}%`
function ButtonBoard() {
  const [chosen, setChosen] = useState(START)
  const [shown, setShown] = useState({ now: START, was: null, n: 0 })
  const last = useRef(START)
  const choose = (key, value) => {
    const next = { ...chosen, [key]: value, ...(key === 'type' && value === 's' ? { feedback: 'd' } : {}) }
    setChosen(next); last.current = next
    /* the pictures change together, once all five are there */
    Promise.all(STATES.map(([s]) => { const i = new Image(); i.src = file(next, s); return i.decode().catch(() => 0) })).then(() => { if (last.current === next) setShown((p) => ({ now: next, was: p.now, n: p.n + 1 })) })
  }
  const text = PROPS.map(([, , key, options]) => options.find(([v]) => v === shown.now[key])[1])
  return (
    <div className="sl-bt">
      <ul className="sl-bt__show" aria-label={`The published Button: ${text[0]}, ${text[1]}, ${text[2].toLowerCase()} size, icon ${text[3].toLowerCase()}, ${text[4].toLowerCase()} feedback`}>
        {STATES.map(([s, name], i) => (
          <li key={s} className={shown.n ? `is-swap-${shown.n % 2}` : undefined} style={{ animationDelay: `${i * 70}ms` }}>
            <span><img src={file(shown.now, s)} alt={name} width="1306" height="158" style={{ width: wide(shown.now, s) }} /></span>
            <span aria-hidden="true"><img src={shown.was ? file(shown.was, s) : file(START, 'a')} alt="" width="1306" height="158" style={{ width: shown.was ? wide(shown.was, s) : '100%' }} /></span>
          </li>
        ))}
      </ul>
      <div className="sl-bt__props">
        <p className="sl-bt__cols" aria-hidden="true"><span>In Figma</span><span>In code</span><span>Options</span></p>
        {PROPS.map(([figma, code, key, options]) => (
          <fieldset key={key} disabled={key === 'feedback' && chosen.type === 's'}>
            <legend>{figma}</legend><span className="sl-bt__code">{code}</span>
            <div>{options.map(([value, name]) => <label key={value}><input type="radio" name={`sl-bt-${key}`} checked={chosen[key] === value} onChange={() => choose(key, value)} /><span>{name}</span></label>)}</div>
          </fieldset>
        ))}
        {MORE.map(([figma, code, what]) => <p key={code} className="sl-bt__row"><span>{figma}</span><span className="sl-bt__code">{code}</span><span>{what}</span></p>)}
        <p className="sl-bt__note">Feedback colours belong to the primary button in its active state.</p>
      </div>
    </div>
  )
}

/* the Input Field in its eight states, filled or outlined */
function InputStates() {
  const [type, setType] = useState('f')
  return (
    <>
      <fieldset className="sl-opts"><legend>type</legend>{[['f', 'Filled'], ['o', 'Outlined']].map(([v, name]) => <label key={v}><input type="radio" name="sl-in-type" checked={type === v} onChange={() => setType(v)} /><span>{name}</span></label>)}</fieldset>
      <div className="sl-in2">{['f', 'o'].map((t) => <div key={t} className={type === t ? undefined : 'is-off'} aria-hidden={type === t ? undefined : 'true'}><Row cols={2} of={`Input field, ${t === 'f' ? 'filled' : 'outlined'}`} items={EIGHT.map((s) => [s, `in-${t}-${s.toLowerCase()}`])} /></div>)}</div>
    </>
  )
}

/* the six cards in the dark and in the light theme, in the same place */
const WIDTHS = { live: [1172, 2345], zones: [793, 1586], fleet: [535, 1070], delay: [640, 1280], trend: [643, 1286], up: [913, 1826] }
const Cards = ({ row, tone }) => <div className={`sl-th__in is-${tone}`} aria-hidden={tone === 'dark' ? 'true' : undefined}>{row.map(([name, w, h, alt]) => <div key={name} style={{ flexGrow: w / h, aspectRatio: `${w} / ${h}` }}><Pic name={`${name}-${tone}`} widths={WIDTHS[name]} sizes={`(max-width: 600px) 92vw, ${Math.round((w / h / row.reduce((a, r) => a + r[1] / r[2], 0)) * 90)}vw`} width={w} height={h} alt={tone === 'light' ? alt : ''} /></div>)}</div>

export default function SpeedlineLibrary() {
  const root = useRef(null)
  useEffect(() => initSpeedlineLibrary(root.current), [])

  return (
    <section className="sl-lb" id="sl-library" aria-labelledby="sl-lb-h" ref={root}>
      {/* ---------- the opening: from the design system to the published library ---------- */}
      <p className="sl-label sl-lb__label"><span>06</span> Coded component library</p>
      <div className="sl-lb__top">
        <h2 id="sl-lb-h">The Figma design system, <em>rebuilt in&nbsp;code.</em></h2>
        <p>The library holds 33 coded components in eight groups. They run in the browser, and most of them have controls for their states and variants.</p>
      </div>
      <ol className="sl-fl" data-flow="">
        <li><h4>Figma Design System</h4><p>The component is drawn with named properties.</p><div><span>Type</span><b>Primary</b></div></li>
        <li><h4>Reusable coded components</h4><p>The same property is set in the code.</p><div><p><span>typeVariant=</span><b>"Primary"</b></p></div></li>
        <li><h4>Published Storybook</h4><p>The component runs in the browser.</p><div><img src={`${IMG}btn/pdc1la.webp`} width="1306" height="158" loading="lazy" decoding="async" alt="The published primary button" /></div></li>
      </ol>
      <div className="sl-ui" data-ui=""><Screen part="side" alt="The published Storybook: component groups on the left, four dashboard cards in the preview, and the controls of the card below" /><Screen part="view" /><Screen part="panel" /></div>
      <div className="sl-ui__phone"><Pic name="ui-phone" widths={[1170]} width="1170" height="1920" alt="The published Storybook on a phone, showing the states of the primary button" /><Pic name="ui-nav" widths={[1170]} width="1170" height="1236" alt="The list of components in the Storybook on a phone, with the Button open" /></div>
      <ul className="sl-ui__notes">
        <li><h4>Sidebar</h4><p>The groups and their components.</p></li>
        <li><h4>Preview</h4><p>The coded component, running in the browser.</p></li>
        <li><h4>Controls</h4><p>Each property, with a field to change it.</p></li>
      </ul>

      {/* ---------- the groups, as they stand in the sidebar of the Storybook ---------- */}
      <Group name="Inputs" text="Everything a person clicks, types in or switches." list={['Button', 'Icon Button', 'Checkboxes', 'Radio Buttons', 'Toggle', 'Input Field', 'Search Bar', 'Text Field']}>
        <Comp wide name="Button" text="Eight properties, with the names and options of the Figma component. Choose one to see the published button in that setting."><ButtonBoard /></Comp>
        <Matrix rows={SELECT} cols={FIVE} label="Icon Button, Checkboxes, Radio Buttons and Toggle in their five states" />
        <Comp name="Input Field" text="One line of text with a label, a supporting text and two optional icons. Error changes the border, the text and the icon together." controls="type, state, label, placeholder, supportingText, showIconBefore, showIconAfter"><InputStates /></Comp>
        <Comp name="Search Bar" text="The search of the dashboard header, with a button that clears it." controls="state, showCancel, placeholder, value, errorText"><Row cols={2} of="Search bar" items={EIGHT.map((s) => [s, `se-${s.toLowerCase()}`])} /></Comp>
        <Comp name="Text Field" text="The taller field for longer notes. Three of its eight states." controls="state, label, placeholder, supportingText, showSupportingText"><Row cols={3} of="Text field" items={['Default', 'Filled', 'Error'].map((s) => [s, `tf-${s.toLowerCase()}`])} /></Comp>
      </Group>

      <Group name="Navigation" text="The parts for moving between screens, tabs and pages." list={['Header', 'Navigation Bar', 'Tab bars', 'Pagination', 'Pagination Row']}>
        <Comp wide name="Header" text="Logo, greeting, search, notifications and profile. Each part can be switched off." controls="showIconButton, showSearchBar, showProfileAvatar, greeting, dateTime, userStatus"><div className="sl-hd"><K n="header" alt="The dashboard header: logo, greeting, date, search bar, notification button and profile" className="is-full" /><Parts n="header" at={[[16, 318], [1250, 1622], [551, 1236]]} /></div></Comp>
        <Comp name="Navigation Bar" text="The side menu: icons only, icons with names, or with a sub menu. Below, a single menu item in its five states." controls="type, menuType, state, icon, text, count">
          <ul className="sl-nv" data-nav="">{[['Collapsed', 'nc'], ['Expanded', 'ne'], ['Sub menu', 'ns']].map(([label, n]) => <li key={n}><K n={n} alt={`Side navigation, ${label.toLowerCase()}`} /><span aria-hidden="true">{label}</span></li>)}</ul>
          <div className="sl-mu">{[['c', 'collapsed'], ['e', 'expanded'], ['s', 'sub menu']].map(([t, name]) => <Row key={t} cols={5} of={`Menu item, ${name}`} items={MENU.map((s) => [s, `nm-${t}-${s.toLowerCase()}`])} />)}</div>
        </Comp>
        <Comp name="Tab bars" text="Five tabs, one of them selected." controls="selectedTab, state, prop1stText to prop5thText"><Row cols={2} of="Tab bar" items={TABS.map((s) => [s, `tb-${s.toLowerCase()}`])} /></Comp>
        <Comp name="Pagination" text="Two buttons and the page number, alone or in a row with the number of records." controls="state, pageNumber, recordsLabel"><Row cols={5} of="Pagination" items={['Default', 'Hovered', 'Focused', 'Pressed', 'Disabled'].map((s) => [s, `pg-${s.toLowerCase()}`])} /><div className="sl-pr"><K n="prow" alt="Pagination row: showing 1 to 5 of 50 records, with the two buttons at the end" className="is-full" /><Parts n="prow" at={[[0, 276], [1310, 1488]]} /><span aria-hidden="true">Pagination Row</span></div></Comp>
      </Group>

      <Group name="Data display" text="The parts that show shipments, vehicles and people." list={['Cards', 'Table Header', 'Table Header Row', 'Table Row', 'Tags', 'Status Tag', 'Indicators', 'Avatars', 'Profile Avatar']}>
        <Comp wide name="Cards" text="Four types, each with its own icon, colour and trend." controls="type, title, value, change, iconName"><Row cols={4} of="Card" items={[1, 2, 3, 4].map((n) => [`Card ${n}`, `card-${n}`])} /></Comp>
        <Comp wide name="Table" text="Three components build one table: Table Header, Table Header Row and Table Row. The coloured mark in each row is a Status Tag." controls="title, subtitle, col1 to col7, vehicleId, type, model, capacity, status">
          <div className="sl-tb" data-table=""><div><K n="thead" alt="Table header: Vehicle List, with three buttons" className="is-full" /><Parts n="thead" at={[[0, 440]]} /></div><div><K n="thr" alt="Columns: vehicle ID, type, model, capacity, assigned driver, status and actions" className="is-full" /><Parts n="thr" at={[[20, 318], [1034, 1120]]} /></div>{TRUCKS.map((t, i) => <div key={t}><K n={`tr-${i + 1}`} alt={t} className="is-full" /><Parts n={`tr-${i + 1}`} at={[[20, 318], [1034, 1120]]} /></div>)}</div>
        </Comp>
        <Matrix rows={LABELS} cols={TYPES.map((t) => [t, t.toLowerCase()])} label="Tags, Status Tag and Indicators in their five types" />
        <Comp name="Avatars" text="Two sizes. The dot shows if a person is available." controls="size, status, showStatus, initials, name, imageUrl"><Row cols={4} className="is-av" of="Avatar" items={[['Online', 'av-b-online'], ['Offline', 'av-b-offline'], ['Busy', 'av-b-busy'], ['In transit', 'av-b-intransit']]} /><Row cols={4} className="is-av" of="Small avatar" items={[['Online', 'av-s-online'], ['Offline', 'av-s-offline'], ['Busy', 'av-s-busy'], ['In transit', 'av-s-intransit']]} /></Comp>
        <Comp name="Profile Avatar" text="The avatar with a name and a role, as it stands in the header." controls="state, name, role, initials, status, showStatus"><Row cols={2} of="Profile avatar" items={['Default', 'Hovered', 'Focused', 'Pressed'].map((s) => [s, `pa-${s.toLowerCase()}`])} /></Comp>
      </Group>

      <Group name="Feedback" text="The parts that show progress." list={['Stepper', 'Process bar']}>
        <Comp name="Stepper" text="The route of one delivery in up to five steps. Every step has its own state: completed, reached, error, default or disabled." controls="stepCount, step1State to step5State, location and time of each step"><ul className="sl-st is-sp" style={{ '--n': 4 }} data-steps="">{STAGES.map((s, i) => <li key={s}><K n={`sp-${i + 1}`} alt={`Stepper, ${s.toLowerCase()}`} /><span aria-hidden="true">{s}</span></li>)}</ul></Comp>
        <Comp name="Process bar" text="Eleven steps of ten percent. Six of them are shown." controls="process, label, showPercentage"><ul className="sl-st is-pb" style={{ '--n': 2 }} data-w={sizes(['pb-0'])} data-row="">{[0, 20, 40, 60, 80, 100].map((n) => <li key={n}><K n={`pb-${n}`} alt={`Process bar at ${n} percent`} /></li>)}</ul></Comp>
      </Group>

      <Group name="Charts and graphs" text="The six information cards of the dashboard, each in the light and in the dark theme. The switch for the theme is in the toolbar of the Storybook." list={['Live Fleet Overview card', 'Fleet Status card', 'Upcoming Deliveries card', 'Delay Reasons card', 'Top Delayed Zones card', 'Delivery trends card']}>
        <div className="sl-ths">{CARDS.map((row) => <div className="sl-th" data-theme="" key={row[0][0]}><Cards row={row} tone="dark" /><Cards row={row} tone="light" /></div>)}</div>
        <p className="sl-th__cap" aria-hidden="true"><span>Light theme</span><span>Dark theme</span></p>
      </Group>

      <Group name="Layout and iconography" text="The lines between the parts and the icons inside them." list={['Dividers', 'Iconography']}>
        <Comp name="Dividers" text="Four lengths, drawn to one scale." controls="size"><ul className="sl-dl" data-lines="">{LINES.map(([label, n]) => <li key={n}><span>{label}</span><K n={n} alt={`Divider, ${label.toLowerCase()}`} /></li>)}</ul></Comp>
        <Comp wide name="Iconography" text="51 icons, called by their names. The same names fill the iconName control of the other components." controls="name, size, color"><ul className="sl-icn" data-icons="">{ICONS.map((n, i) => <li key={n}><i style={{ '--x': i % 17, '--y': Math.floor(i / 17) }} /><span>{n}</span></li>)}</ul></Comp>
      </Group>

      {/* ---------- the link ---------- */}
      <div className="sl-lb__go">
        <h3>The library is published <em>and open to explore.</em></h3>
        <p>Open a component, change its controls and switch the theme, all in the browser.</p>
        <Button as="a" href={STORYBOOK} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" iconTrailing={<Arrow />}>Explore Component Library</Button>
      </div>
    </section>
  )
}
