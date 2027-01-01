import { useLayoutEffect, useRef } from 'react'
import Button from '../../components/Button'
import { Arrow } from './AbandonedGymShowcase'
import { initLiveMotion, initNextMotion } from './gloitelClosingMotion'
import './gloitelClosing.css'

/* 05 · Live website: words and the only button on the left, on the right the face of points of the hero, the same picture, with more dots in the neck (labs/gloitel-live-face/neck.py), and the same movement (gloitelFace.js): it turns to the visitor and its dots give way to the pointer.
   06 · Next project: the one after this in the portfolio's own order (Case Studies page), with the cover and the description it has there.
   The cover stands whole and in its own colours at the right edge; its light wall and desk go on behind the words to the left edge (gloitelClosing.css), so the section is one light room. */
const IMG = '/case-studies/gloitel-consulting/img/'
const SITE = 'https://www.gloitel.com/'
const NEXT = {
  to: '/case-studies/speedline-couriers-logistics-dashboard',
  title: ['SpeedLine Couriers', 'Logistics Dashboard'], /* one title, in two sizes */
  desc: 'A logistics dashboard built around a route planner, designed to make delivery operations and route management easier.',
}
const COVER = { src: IMG + 'next-speedline.webp', srcSet: `${IMG}next-speedline-1440.webp 1440w, ${IMG}next-speedline.webp 2880w`, sizes: '(max-width: 820px) 100vw, 75vw', width: 2880, height: 1920, loading: 'lazy', decoding: 'async' }

export function GloitelLive() {
  const root = useRef(null)
  useLayoutEffect(() => initLiveMotion(root.current), [])
  return (
    <section className="gl" id="gc-live" ref={root} aria-labelledby="gc-live-title">
      <div className="gl-light" aria-hidden="true"><img src={IMG + 'hero-light.webp'} alt="" loading="lazy" decoding="async" /></div>
      <div className="gl-figure"><div className="gl-face" data-face=""><img src={IMG + 'live-face.webp'} width="1920" height="1080" loading="lazy" decoding="async" alt="The head and shoulders made of blue points of light from the top of this page" /></div></div>
      <div className="gl-say">
        <p className="go-k"><b>05</b> / Live website</p>
        <h2 className="go-h" id="gc-live-title"><span>Experience</span> <em>Gloitel Consulting</em></h2>
        <p className="go-p">The redesigned pages are online. Open the menu, pick a service and explore it for yourself.</p>
        <div><Button as="a" href={SITE} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" iconTrailing={<Arrow />}>View Live Website</Button></div>
      </div>
    </section>
  )
}

export function GloitelNext() {
  const root = useRef(null)
  useLayoutEffect(() => initNextMotion(root.current), [])
  return (
    <section className="gn" id="gc-next" ref={root} aria-labelledby="gc-next-title">
      <a className="gn-pic" href={NEXT.to} aria-label={NEXT.title.join(' ')} tabIndex={-1} data-pic="">
        <span data-move="">
          <img {...COVER} alt="The SpeedLine dashboard on a desktop screen, in its light theme, and on a tablet beside it, in its dark theme" />
        </span>
      </a>
      <div className="gn-say">
        <p className="go-k">Next project</p>
        <h2 className="go-h" id="gc-next-title"><span>{NEXT.title[0]}</span> <span>{NEXT.title[1]}</span></h2>
        <p className="go-p">{NEXT.desc}</p>
        <div><Button as="a" href={NEXT.to} variant="secondary" size="lg" iconTrailing={<Arrow />}>Explore Project</Button></div>
      </div>
    </section>
  )
}
