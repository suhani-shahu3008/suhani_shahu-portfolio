import { useEffect, useRef } from 'react'
import { initSpeedlineResearch } from './speedlineResearchMotion'
import { FACTS, CHALLENGES, LAST_MILE, QUESTIONS, TALK, OBSTACLES, CARRIERS, SHARED, PERSONA, EMPATHY, INSIGHTS, ROWS, JOURNEY, AREAS, SIGN_IN, MODULES } from './speedlineResearchData'
import './speedlineResearch.css'

/* 03 Research & discovery, built on the logic of the Anomaly Observatory's research section: a statement over one wide picture, the survey on a glass console that overlaps it, the comparison as equal columns, and one line that leaves the persona's photograph, passes her empathy map and becomes her journey.
   The two interviews are told differently because the material is: Fegio gave figures, the owner gave words.
   Here the line is the blue route of Section 02. It stops at the four parts of the empathy map and at the five insights before it turns into the day of the persona. The architecture and the user flow are drawn in the same line, box for box from the originals.
   Pictures, all from her Figma file: the port of its Business goals (500:17063), the parcels of its Secondary research (500:16964), the persona (500:16411) and the logos (500:16642, 500:16906, 500:16907). */
const IMG = '/case-studies/speedline-couriers/img/research'
const C = 2 * Math.PI * 80
const N = ({ v }) => <><span data-n={v}>{v}</span>%</>

/* each group of screens stands under its module on a narrow screen: first half row of every group */
const STACK = MODULES.reduce((at, m, i) => [...at, i ? at[i - 1] + MODULES[i - 1][5].length * 2 + 1 : 3], [])
const place = (id, wide, narrow) => ({ 'data-node': id, style: { '--c': wide[0], '--r': wide[1], '--nc': narrow[0], '--nr': narrow[1] } })

export default function SpeedlineResearch() {
  const root = useRef(null)
  useEffect(() => initSpeedlineResearch(root.current), [])

  return (
    <section className="sl-rs" id="sl-research" aria-labelledby="sl-rs-h" ref={root}>
      {/* ---------- the opening ---------- */}
      <p className="sl-label sl-rs__label"><span>03</span> Research &amp; discovery</p>
      <div className="sl-rs__top">
        <h2 id="sl-rs-h">Two logistics companies, one large and one small. Both <em>struggle with delays.</em></h2>
        <dl className="sl-rs__facts">{FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
      <figure className="sl-port" data-port="">
        <img src={`${IMG}/port-1536.webp`} srcSet={`${IMG}/port-900.webp 900w, ${IMG}/port-1536.webp 1536w`} sizes="(max-width: 700px) 150vw, 100vw" width="1536" height="1024" loading="lazy" decoding="async" alt="A container port at sunset, with cranes loading a ship and trucks carrying containers along the quay" />
      </figure>

      {/* ---------- interview 01: the figures ---------- */}
      <article className="sl-one" aria-labelledby="sl-one-h">
        <div className="sl-desk" data-desk="">
          <header className="sl-who">
            <img src={`${IMG}/fegio.webp`} width="360" height="360" loading="lazy" decoding="async" alt="Fegio Shipping & Logistics logo" />
            <div>
              <p className="sl-key">Interview 01</p>
              <h3 id="sl-one-h">Fegio Shipping &amp; Logistics</h3>
            </div>
            <p>A large, technology-driven company, founded in 2018 with its headquarters in Mumbai and a hub in Nagpur. It handles freight forwarding, warehousing, customs and last-mile delivery.</p>
          </header>
          <figure className="sl-ring" data-chart="">
            <figcaption>Has e-commerce influenced logistics operations?</figcaption>
            <div>
              <div className="sl-ring__c" role="img" aria-label="91% yes, 9% no">
                <svg viewBox="0 0 184 184" aria-hidden="true">
                  <circle cx="92" cy="92" r="80" data-arc="" data-late="" strokeDasharray={`${C * 0.09 - 2.4} ${C}`} strokeDashoffset={-C * 0.91 - 1.2} />
                  <circle cx="92" cy="92" r="80" data-arc="" strokeDasharray={`${C * 0.91 - 2.4} ${C}`} strokeDashoffset="-1.2" />
                </svg>
                <p><N v={91} /></p>
              </div>
              <ul><li><i />Yes<b><N v={91} /></b></li><li><i />No<b><N v={9} /></b></li></ul>
            </div>
          </figure>
          <figure className="sl-cols" data-chart="">
            <figcaption>Key challenges from e-commerce growth</figcaption>
            <div>
              <ul>{CHALLENGES.map(([k, v]) => <li key={k}><b><N v={v} /></b><i data-g="y" style={{ '--v': v }} /></li>)}</ul>
              <ul>{CHALLENGES.map(([k]) => <li key={k}>{k}</li>)}</ul>
            </div>
          </figure>
          <figure className="sl-bars" data-chart="">
            <figcaption>What affects last-mile delivery</figcaption>
            <ul>{LAST_MILE.map(([k, v]) => <li key={k}><span>{k}</span><u><i data-g="x" style={{ width: `${v / 0.5}%` }} /></u><b><N v={v} /></b></li>)}</ul>
          </figure>
        </div>
        <div className="sl-after">
          <div>
            <p className="sl-key" id="sl-q">Questionnaire, 4 of 15 questions</p>
            <ul aria-labelledby="sl-q">{QUESTIONS.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
          <div className="sl-gave">
            <p className="sl-key">What it gave the project</p>
            <p>Last-mile delivery, inventory control and route planning cause the most trouble. That made the case for <em>one centralised dashboard.</em></p>
          </div>
        </div>
      </article>

      {/* ---------- interview 02: the words ---------- */}
      <article className="sl-two" aria-labelledby="sl-two-h">
        <div className="sl-two__by">
          <figure data-parcels="">
            <img src={`${IMG}/parcels-1536.webp`} srcSet={`${IMG}/parcels-900.webp 900w, ${IMG}/parcels-1536.webp 1536w`} sizes="(max-width: 900px) 120vw, 46vw" width="1536" height="1024" loading="lazy" decoding="async" alt="Two delivery trucks beside rows of stacked parcels outside a warehouse at sunset" />
          </figure>
          <div className="sl-two__why">
            <p className="sl-key" id="sl-w">What gets in the way</p>
            <ul aria-labelledby="sl-w">{OBSTACLES.map(([k, v]) => <li key={k}><h4>{k}</h4><p>{v}</p></li>)}</ul>
          </div>
        </div>
        <div className="sl-two__tx">
          <header>
            <p className="sl-key">Interview 02</p>
            <h3 id="sl-two-h">The owner of a small logistics company</h3>
            <p>In mid-2021, after Covid closed the dining area of a café in Chennai, its owner began delivering with the vehicles and stock room already there. The company now serves Tamil Nadu, Kerala, Telangana and Pune.</p>
          </header>
          <dl>{TALK.map(([q, a]) => <div key={q}><dt>{q}</dt><dd><q>{a}</q></dd></div>)}</dl>
          <div className="sl-gave">
            <p className="sl-key">What it gave the project</p>
            <p>Customers expect a parcel on time, even when the delay starts elsewhere. The dashboard answers with an <em>alerts panel</em> and a clear order status.</p>
          </div>
        </div>
      </article>

      {/* ---------- secondary research ---------- */}
      <div className="sl-vs">
        <div className="sl-head">
          <div><p className="sl-key">Secondary research</p><h3>Blue Dart and Delhivery face <em>the same four problems.</em></h3></div>
          <p>Large companies answer with technology and standard systems, small ones with flexibility and personal coordination. Between them is a clear digital gap.</p>
        </div>
        <div className="sl-vs__two" data-vs="">
          {CARRIERS.map((c) => (
            <section key={c.name}>
              <header><span><img src={`${IMG}/${c.logo}.webp`} width="480" height="400" loading="lazy" decoding="async" alt="" /></span><div><h4>{c.name}</h4><p>{c.since}</p></div></header>
              <p className="sl-pins"><b>{c.pins}</b> PIN codes</p>
              <u aria-hidden="true"><i style={{ width: `${c.share * 100}%` }} /></u>
              <dl>{c.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </section>
          ))}
        </div>
        <ul className="sl-vs__same" aria-label="What both companies struggle with">{SHARED.map(([k, v]) => <li key={k}><h4>{k}</h4><p>{v}</p></li>)}</ul>
      </div>

      {/* ---------- persona, empathy map, insights and journey on one line ---------- */}
      <div className="sl-her" data-her="">
        <svg className="sl-wire" aria-hidden="true" focusable="false"><path className="is-plan" /><path className="is-plan" /><path className="is-run" /><path className="is-run" /><g><circle r="9" /><circle r="4" /></g></svg>
        <div className="sl-per">
          <figure data-face=""><img src={`${IMG}/ananya-1080.webp`} srcSet={`${IMG}/ananya-640.webp 640w, ${IMG}/ananya-1080.webp 1080w`} sizes="(max-width: 900px) 100vw, 46vw" width="1080" height="1091" loading="lazy" decoding="async" alt="Ananya Kapoor, the persona" /></figure>
          <div>
            <p className="sl-key">User persona</p>
            <h3>Ananya Kapoor</h3>
            <p className="sl-per__who">Delivery Operations Manager, 32, South Bombay</p>
            <p className="sl-per__is">Ananya manages the daily deliveries of a mid-sized logistics company in Mumbai. Without live shipment and vehicle data, fast decisions are hard in busy delivery hours.</p>
            <dl>{PERSONA.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>

        <div className="sl-emp">
          <p className="sl-key">Empathy map</p>
          <h3>What Ananya’s day feels like</h3>
          <div className="sl-emp__in">{EMPATHY.map(([k, v]) => <section key={k} data-stop="branch"><i className="sl-dot" aria-hidden="true" /><h4>{k}</h4><ul>{v.map((t) => <li key={t}>{t}</li>)}</ul></section>)}</div>
        </div>

        <div className="sl-ins">
          <div className="sl-head">
            <div><p className="sl-key">Key insights</p><h3>Five things the dashboard <em>had to solve</em></h3></div>
            <p className="sl-key">The need behind each one</p>
          </div>
          <ol>{INSIGHTS.map(([t, need, from]) => <li key={t} data-stop=""><i className="sl-dot" aria-hidden="true" /><h4>{t}</h4><div><p>{need}</p><p>From: {from}</p></div></li>)}</ol>
        </div>

        <div className="sl-jr">
          <div className="sl-head">
            <div><p className="sl-key">User journey map</p><h3>Ananya’s day, from <em>overwhelmed to relieved</em></h3></div>
            <p>The line follows the emotion noted at each of the five stages. It is not a score.</p>
          </div>
          <div className="sl-jr__mood" aria-hidden="true">{JOURNEY.map((j, i) => <span key={j[0]} style={{ '--i': i, '--l': j[2] }} className={i % 2 ? 'is-low' : undefined}><i className="sl-dot" data-mood="" /><b>{j[1]}</b></span>)}</div>
          <div className="sl-jr__in">
            <div className="sl-jr__k" aria-hidden="true"><span />{ROWS.map((r) => <p key={r} className="sl-key">{r}</p>)}</div>
            <ol>{JOURNEY.map(([stage, mood, , ...rows]) => <li key={stage} data-stage=""><i className="sl-dot" aria-hidden="true" /><h4>{stage}<em>{mood}</em></h4><dl>{rows.map((t, i) => <div key={t}><dt>{ROWS[i]}</dt><dd>{t}</dd></div>)}</dl></li>)}</ol>
          </div>
        </div>
      </div>

      {/* ---------- information architecture ---------- */}
      <div className="sl-ia">
        <div className="sl-head">
          <div><p className="sl-key">Information architecture</p><h3>The whole product in <em>eight areas</em></h3></div>
          <p>From onboarding to settings, each area holds its own screens and tools.</p>
        </div>
        <div className="sl-ia__map" data-ia="">
          <svg className="sl-wire" aria-hidden="true" focusable="false" />
          <p className="sl-box is-root" data-node="root">SpeedLine Couriers</p>
          {AREAS.map(([area, screens], a) => <section key={area}><h4 className="sl-box is-area" data-node={`a${a}`}>{area}</h4><ol>{screens.map((s, i) => <li key={s} className="sl-box" data-node={`a${a}-${i}`}>{s}</li>)}</ol></section>)}
        </div>
      </div>

      {/* ---------- user flow ---------- */}
      <div className="sl-flow" data-flow="">
        <svg className="sl-wire" aria-hidden="true" focusable="false" />
        <div className="sl-flow__one" data-one="">
          <header><p className="sl-key">User flow</p><h3>From signing in to <em>every module</em></h3></header>
          {SIGN_IN.map(([id, label, w, n]) => <p key={id} className={`sl-box ${id === 'start' ? 'is-root' : 'is-area'}`} {...place(id, w, n)}>{label}</p>)}
        </div>
        <div className="sl-flow__two">
          <dl>
            <div><dt>Signing in</dt><dd>A lost password leads back to the login, through a code or the technical team.</dd></div>
            <div><dt>Inside the dashboard</dt><dd>Seven modules follow one another, and each opens its own screens.</dd></div>
          </dl>
          <p className="sl-box is-area sl-flow__again" data-node="again">Login</p>
          {MODULES.map(([id, label, side, row, first, screens], m) => (
            <section key={id} className={`is-${side}`}>
              <h4 className="sl-box is-area" {...place(id, [10, row], [1, STACK[m] + screens.length - 1])}>{label}</h4>
              <ul>{screens.map((s, i) => <li key={s} className="sl-box" {...place(`${id}-${i}`, [side === 'r' ? 14 : 5, first + i * 2], [4, STACK[m] + i * 2])}>{s}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
