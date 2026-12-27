import { useLayoutEffect, useRef } from 'react'
import Button from '../../components/Button'
import { Arrow } from './AbandonedGymShowcase'
import { initNextMotion } from './abandonedGymClosingMotion'
import './abandonedGymClosing.css'

/* 08 · Next project: the one after this in the portfolio's own order (homepage and Case Studies page), with its card picture and description.
   The Observatory's closing link: one picture across the page, dimmed, that opens from the margins and lights up under the pointer.
   The words stand on the picture's empty wall, clear of the laptop; on small screens they stand under it. */
const NEXT = {
  to: '/case-studies/bharat-sanskriti-website',
  title: 'Bharat Sanskriti Website',
  desc: 'An introductory website concept for a future civilization in Dubai rooted in Indian culture and heritage.',
  image: '/case-studies/bharat-sanskriti-website.webp',
}

export default function AbandonedGymNext() {
  const root = useRef(null)
  useLayoutEffect(() => initNextMotion(root.current), [])
  return (
    <section className="ag-cl ag-next" id="ag-next" aria-labelledby="ag-next-h" ref={root}>
      <a className="ag-next__card" href={NEXT.to}>
        <div className="ag-next__pic"><img src={NEXT.image} width="2000" height="1500" loading="lazy" decoding="async" alt="" /></div>
        <div className="ag-next__say">
          <p className="ag-ov__k">Next project</p>
          <h2 id="ag-next-h">{NEXT.title}</h2>
          <p className="ag-ov__p">{NEXT.desc}</p>
        </div>
      </a>
      <div className="ag-next__go"><Button as="a" href={NEXT.to} variant="primary" size="lg" iconTrailing={<Arrow />}>Explore Project</Button></div>
    </section>
  )
}
