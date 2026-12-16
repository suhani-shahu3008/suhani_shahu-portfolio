import { useEffect, useRef, useState } from 'react'

const DEFAULT_LINKS = [
  { label: 'Email', value: 'suhanishahu3008@gmail.com', href: 'mailto:suhanishahu3008@gmail.com' },
  { label: 'Phone', value: '+91 92848 28790', href: 'tel:+919284828790' },
  { label: 'LinkedIn', value: 'Suhani Shahu', href: 'https://www.linkedin.com/in/suhani-shahu-b755463a0/', external: true },
  { label: 'Behance', value: 'suhanishahu', href: 'https://www.behance.net/suhanishahu', external: true },
  { label: 'Instagram', value: '_softy_3008', href: 'https://www.instagram.com/_softy_3008', external: true },
]

const DEFAULT_LEDE =
  "Whether you have a project in mind, an opportunity to share, or simply want to talk design, I'd love to hear from you."

function Arrow() {
  return (
    <svg className="lc-ar" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M5 17 17 5M8 5h9v9" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

/**
 * The homepage's Let's Connect section as a component: a masthead headline
 * with a short standfirst beside it, then a ruled index of contact links.
 * Letters rise through masks, the standfirst wipes open and each row draws
 * its rule before its name rises, all once the section scrolls into view;
 * hovering a row rolls its name to pink and turns the arrow.
 *
 * @param {{
 *   id?: string,
 *   num?: string,
 *   title?: string,
 *   lede?: string,
 *   links?: Array<{ label: string, value: string, href: string, external?: boolean }>,
 * }} props
 */
export default function LetsConnect({
  id = 'lets-connect',
  num = '04',
  title = "Let's Connect.",
  lede = DEFAULT_LEDE,
  links = DEFAULT_LINKS,
}) {
  const rootRef = useRef(null)
  const [anim, setAnim] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    setAnim(true)
    const mast = root.querySelector('.lc-mast')
    const rows = [...root.querySelectorAll('.lc-row')]
    const letters = root.querySelectorAll('.lc-title .ch').length
    let doneTimer
    const io = new IntersectionObserver((entries) => {
      let k = 0
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        io.unobserve(e.target)
        if (e.target === mast) {
          mast.classList.add('is-in')
          // once every letter has landed, drop the masks so nothing clips
          doneTimer = setTimeout(() => mast.classList.add('is-done'), 1450 + letters * 32)
        } else {
          e.target.style.setProperty('--d', `${k++ * 110}ms`)
          e.target.classList.add('is-in')
        }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 })
    io.observe(mast)
    rows.forEach((r) => io.observe(r))
    return () => { io.disconnect(); clearTimeout(doneTimer) }
  }, [])

  // letters kept whole per word, so a narrow screen only breaks between words
  let n = 0
  const words = title.split(' ').map((word, w) => (
    <span key={w}>
      {w > 0 && ' '}
      <span className="lc-w" aria-hidden="true">
        {Array.from(word).map((c, i) => (
          <span className="ch-o" key={i}><span className="ch" style={{ '--i': n++ }}>{c}</span></span>
        ))}
      </span>
    </span>
  ))

  return (
    <section className={`lc${anim ? ' lc-anim' : ''}`} id={id} ref={rootRef}>
      <div className="lc-head">
        <span className="dot" />
        <span className="k"><b>{num}</b> — Get in Touch</span>
        <span className="rule" />
      </div>
      <div className="lc-mast">
        <h2 className="lc-title" aria-label={title}>{words}</h2>
        <div className="lc-side">
          <p className="lc-lede">{lede}</p>
          <div className="lc-meta">
            <span>Contact</span>
            <span><b>{String(links.length).padStart(2, '0')}</b> Links</span>
          </div>
        </div>
      </div>
      <ul className="lc-rows">
        {links.map((l, i) => (
          <li key={l.label}>
            <a
              className="lc-row"
              href={l.href}
              {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              data-cursor
            >
              <i className="lc-rule" />
              {i === links.length - 1 && <i className="lc-rule lc-rule--b" />}
              <i className="lc-fill" />
              <span className="lc-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="lc-lb">
                <span className="in">
                  <span className="roll"><span>{l.label}</span><span aria-hidden="true">{l.label}</span></span>
                </span>
              </span>
              <span className="lc-v"><span className="lc-vi">{l.value}</span></span>
              <span className="lc-aw"><Arrow /></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
