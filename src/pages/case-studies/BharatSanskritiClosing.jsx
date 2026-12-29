import { useEffect, useLayoutEffect, useRef } from 'react'
import Button from '../../components/Button'
import { Arrow } from './AbandonedGymShowcase'
import { initNextSceneMotion } from './bharatSanskritiBrandMotion'
import { initFaceDots } from './bharatSanskritiFace'
import { initLiveMotion } from './bharatSanskritiWebsiteMotion'
import './bharatSanskritiBrand.css'
import './bharatSanskritiWebsite.css'

/* 05 · Live website: one scene over the whole width, the lake at sunset with the Dubai skyline. No screen of the website on it:
   the scenery, and in its left third the label, the heading, one sentence and the only button of the section. On phones the words stand under the picture.
   06 · Next project: the one after this in the portfolio's own order, with the cover it has on the homepage, in two layers: the blue light and the face of points, whose dots move away from the pointer (bharatSanskritiFace.js).
   Built like the ends of the Observatory and the Gym: the whole picture is a link, the button stands at the right. */
const DIR = '/case-studies/bharat-sanskriti-website/'
const SITE = 'https://bharatsanskrit.com/'
const NEXT = {
  to: '/case-studies/gloitel-consulting-website-redesign',
  title: 'Gloitel Consulting: Website Redesign',
  desc: 'A 5-page website redesigned into nearly 60 pages on one design system.',
}

export function BharatSanskritiLive() {
  const root = useRef(null)
  useLayoutEffect(() => initLiveMotion(root.current), [])
  return (
    <section className="bl" id="bs-live" ref={root} aria-labelledby="bs-live-title">
      <figure className="bl-pic" data-pic="">
        <picture>
          <source media="(max-width: 720px)" srcSet={DIR + 'img/live-lake-phone.webp'} width="1170" height="1462" />
          <img src={DIR + 'img/live-lake.webp'} srcSet={`${DIR}img/live-lake-1440.webp 1440w, ${DIR}img/live-lake.webp 2560w`} sizes="100vw" width="2560" height="1442" alt="A lake at sunset: a glass pavilion and a lit garden path on the left, a round deck over the water, and the Dubai skyline with its tallest tower on the right" loading="lazy" decoding="async" />
        </picture>
      </figure>
      <div className="bl-say">
        <p className="bo-k"><b>05</b> / Live website</p>
        <h2 className="bo-h" id="bs-live-title"><span>Experience</span> <em>Bharat Sanskriti</em></h2>
        <p className="bo-p">Discover a new vision of living, culture and experiences through the Bharat Sanskriti digital experience.</p>
        <div><Button as="a" href={SITE} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" iconTrailing={<Arrow />}>VIEW LIVE WEBSITE</Button></div>
      </div>
    </section>
  )
}

export function BharatSanskritiNext() {
  const root = useRef(null)
  useLayoutEffect(() => initNextSceneMotion(root.current), [])
  useEffect(() => initFaceDots(root.current), [])
  return (
    <section className="bx" id="bs-next" aria-labelledby="bs-next-h" ref={root}>
      <a className="bx-card" href={NEXT.to}>
        <div className="bx-pic" data-reveal="">
          <img className="is-light" src={DIR + 'img/next-light.webp'} width="1600" height="877" loading="lazy" decoding="async" alt="" />
          <span className="is-face"><img src={DIR + 'img/next-face.webp'} width="1920" height="1080" loading="lazy" decoding="async" alt="" /></span>
        </div>
        <div className="bx-say">
          <p className="bo-k">Next project</p>
          <h2 className="bo-h" id="bs-next-h">{NEXT.title}</h2>
          <p className="bo-p">{NEXT.desc}</p>
        </div>
      </a>
      <div className="bx-go"><Button as="a" href={NEXT.to} variant="primary" size="lg" iconTrailing={<Arrow />}>Explore Project</Button></div>
    </section>
  )
}
