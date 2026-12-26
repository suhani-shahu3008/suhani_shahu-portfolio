/* Reusable parts for The Anomaly Observatory (video player, compare slider, section header, testing round).
   Not rendered until their section is rebuilt and approved. */
import { useEffect, useRef, useState } from 'react'
import { img, MODELS } from './anomalyData'

/* ---------- small parts ---------- */
export const ArrowIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" width="12" height="12" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function SecHead({ n, t, children }) {
  return (
    <header className="ao-sh ao-wrap">
      <p className="ao-sh__k"><span>{n}</span>{t}</p>
      {children && <h2 className="ao-d2" data-rv="lines">{children}</h2>}
    </header>
  )
}

export const Pic = ({ n, alt = '', className }) => <img className={className} src={img(n)} alt={alt} loading="lazy" decoding="async" />

/* native controls; pauses when scrolled away; never autoplays */
export function Film({ src, poster, title, muted = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused) v.pause() }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} className="ao-film" src={src} poster={poster} preload="metadata" controls playsInline muted={muted} aria-label={title} />
}

export function Compare() {
  const [k, setK] = useState(0)
  const [x, setX] = useState(50)
  const box = useRef(null)
  const move = (cx) => { const r = box.current.getBoundingClientRect(); setX(Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100))) }
  const down = (e) => {
    move(e.clientX)
    const mv = (ev) => move(ev.clientX)
    const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up) }
    addEventListener('pointermove', mv); addEventListener('pointerup', up)
  }
  const key = (e) => { if (e.key === 'ArrowLeft') setX((v) => Math.max(0, v - 5)); if (e.key === 'ArrowRight') setX((v) => Math.min(100, v + 5)) }
  return (
    <div className="ao-cmp">
      <div className="ao-cmp__stage" ref={box} onPointerDown={down} style={{ '--x': `${x}%` }}>
        <img src={img(`rf-${k + 1}`)} alt={`Refined model: ${MODELS[k]}`} />
        <div className="ao-cmp__top"><img src={img(`lp-${k + 1}`)} alt={`Initial low-poly model: ${MODELS[k]}`} /></div>
        <span className="ao-cmp__tag is-l">Initial low-poly</span>
        <span className="ao-cmp__tag is-r">Refined after round 1</span>
        <span className="ao-cmp__handle" role="slider" tabIndex={0} aria-label="Compare models" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(x)} onKeyDown={key}><i /></span>
      </div>
      <ol className="ao-cmp__thumbs">
        {MODELS.map((m, i) => (
          <li key={m}><button type="button" className={k === i ? 'is-on' : ''} onClick={() => setK(i)} aria-label={m}><img src={img(`rf-${i + 1}`)} alt="" loading="lazy" /></button></li>
        ))}
      </ol>
    </div>
  )
}

/* one user-testing round: method, real scores per participant, the document's own lists */
export function RoundBlock({ r, children }) {
  return (
    <div className="ao-round ao-wrap">
      <div className="ao-round__head">
        <p className="ao-label">User testing · {r.r}</p>
        <h3 className="ao-d3">{r.sub}</h3>
        <dl className="ao-round__meta">
          <div><dt>Participants</dt><dd>5</dd></div>
          <div><dt>Testing type</dt><dd>{r.type}</dd></div>
          <div><dt>Prototype</dt><dd>{r.proto}</dd></div>
          <div><dt>Duration</dt><dd>{r.time}</dd></div>
          <div><dt>Tools</dt><dd>{r.tools}</dd></div>
        </dl>
      </div>
      <div className="ao-dots" role="img" aria-label={`${r.r} ratings out of 10: ${r.scores.join(', ')}`}>
        <div className="ao-dots__axis" aria-hidden="true">{[0, 2, 4, 6, 8, 10].map((t) => <span key={t} style={{ left: `${t * 10}%` }}>{t}</span>)}</div>
        {r.scores.map((s, i) => (
          <div className="ao-dots__row" key={i}>
            <span className="ao-dots__p">P0{i + 1}</span>
            <span className="ao-dots__track"><i data-dot={s / 10} style={{ left: `${s * 10}%` }} /></span>
            <b>{s}</b>
          </div>
        ))}
        {r.avg && <p className="ao-dots__avg"><span>{r.avg}</span>/10 average rating, as reported in the testing summary</p>}
      </div>
      {children}
      <div className={`ao-round__lists is-${r.lists.length}`}>
        {r.lists.map(([t, items]) => (
          <div key={t}><p className="ao-h4">{t}</p><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>
        ))}
      </div>
    </div>
  )
}
