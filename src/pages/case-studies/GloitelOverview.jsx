import { useLayoutEffect, useRef, useState } from 'react'
import { initOverviewMotion } from './gloitelOverviewMotion'
import './gloitelOverview.css'

/* 02 · Project overview, in four steps:
     A  who Gloitel Consulting is and what the redesign is for
     B  the existing website, a Framer template: its homepage, what was missing, and three more pages that open with the same layout
     C  the objective: a page of the new website grows to the full width while the blue light comes up behind it
     D  the role
   The old pages are the 1440 designs of the Figma page "Suhani", the new one is "AI Strategy & Consulting" on the page "Suhani Gloitel". */
const IMG = '/case-studies/gloitel-consulting/img/'
const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const LIMITS = [
  ['Template-based design', 'About, Our Creations and Contact open with the same layout.'],
  ['Basic company introduction', 'One short paragraph on the homepage.'],
  ['Limited service information', 'Each service gets a line or two.'],
  ['No service pages', 'The menu has Home, About, Our Creations, Contact and FAQ.'],
]
const REPEATED = [
  ['old-about', 'About', 'The old About page: a label, a two-line heading, a short text and buttons, all centred'],
  ['old-work', 'Our Creations', 'The old Our Creations page, with the same centred layout'],
  ['old-contact', 'Contact', 'The old Contact page, again with the same centred layout'],
]
const GOALS = ['Detailed service information', 'Better content organisation', 'Clear information architecture', 'Consistent visual hierarchy', 'A professional digital presence']
const ROLE = ['UI/UX Design', 'Website Redesign', 'Information Architecture', 'Design System']

/* a heading word by word, so that the words can arrive one after another; the second part is blue */
const words = (text) => text.split(' ').flatMap((w, i) => [i ? ' ' : '', <span key={i}>{w}</span>])
const Say = ({ as: Tag, id, plain, blue }) => <Tag className="go-h" id={id} data-say="">{words(plain)} <em>{words(blue)}</em></Tag>

export default function GloitelOverview() {
  const root = useRef(null)
  const [still] = useState(isStill)
  useLayoutEffect(() => (still ? undefined : initOverviewMotion(root.current)), [still])

  return (
    <section className="gc-ov" id="gc-overview" ref={root} aria-labelledby="gc-overview-title">
      {/* ============ A · introduction ============ */}
      <header className="go-row go-top">
        <p className="go-k go-top__k"><b>02</b> / Project overview</p>
        <Say as="h2" id="gc-overview-title" plain="From a Basic Template to a" blue="Detailed Service Website" />
        <p className="go-p" data-rise="">Gloitel Consulting is an IT company offering website development, mobile apps and AI solutions. I redesigned its website so that visitors can understand those services in detail.</p>
      </header>

      {/* ============ B · the existing website ============ */}
      <div className="go-row go-old">
        <div className="go-old__t">
          <p className="go-k" data-rise="">The existing website</p>
          <Say as="h3" plain="Built on a" blue="Framer Template" />
          <p className="go-p" data-rise="">It covered the branding, a basic company introduction and a brief overview of what the company does.</p>
          <dl className="go-limits">{LIMITS.map(([k, v]) => <div key={k} data-line=""><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <figure className="go-win go-old__pic" data-old=""><img src={IMG + 'old-home.webp'} srcSet={`${IMG}old-home-1000.webp 1000w, ${IMG}old-home.webp 2000w`} sizes="(max-width: 1000px) 94vw, 56vw" width="2000" height="2067" alt="The old Gloitel homepage: a short headline beside a face made of particles, then a section about the company with one paragraph and three service names" loading="lazy" decoding="async" /></figure>
      </div>
      <div className="go-row go-same" data-same="">
        {REPEATED.map(([src, name, alt]) => (
          <figure key={src}>
            <div className="go-win"><img src={`${IMG}${src}.webp`} width="1436" height="628" alt={alt} loading="lazy" decoding="async" /></div>
            <figcaption className="go-k">{name}</figcaption>
          </figure>
        ))}
      </div>

      {/* ============ C · the objective ============ */}
      <div className="go-new">
        <div className="go-new__light" data-light="" aria-hidden="true"><img src={IMG + 'hero-light.webp'} alt="" loading="lazy" decoding="async" /></div>
        <div className="go-row go-new__t">
          <p className="go-k" data-rise="">Design objective</p>
          <Say as="h3" plain="A Website That" blue="Explains the Services" />
          <p className="go-p" data-rise="">What used to be a line on the homepage is now a page of its own. This one covers AI strategy and consulting.</p>
        </div>
        <figure className="go-win go-new__pic" data-new=""><img src={IMG + 'new-ai-strategy.webp'} srcSet={`${IMG}new-ai-strategy-1440.webp 1440w, ${IMG}new-ai-strategy.webp 2880w`} sizes="94vw" width="2880" height="1580" alt="The new AI Strategy and Consulting page: a menu with What we do, Industries and Engineering, a clear headline, an introduction, two buttons and a photograph of a team planning around a table" loading="lazy" decoding="async" /></figure>
        <ul className="go-goals">{GOALS.map((g) => <li key={g} data-line=""><span>{g}</span></li>)}</ul>
      </div>

      {/* ============ D · the role ============ */}
      <div className="go-row go-role">
        <div className="go-role__light" aria-hidden="true"><img src={IMG + 'hero-light.webp'} alt="" loading="lazy" decoding="async" /></div>
        <div className="go-role__t">
          <p className="go-k" data-rise="">My role</p>
          <Say as="h3" plain="I Redesigned the" blue="Whole Website" />
        </div>
        <ul data-role="">{ROLE.map((r) => <li key={r}><span>{r}</span></li>)}</ul>
      </div>
    </section>
  )
}
