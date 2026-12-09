import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import SiteRail from '../components/SiteRail'
import Button from '../components/Button'
import GrainField from '../components/GrainField'
import CaseStudiesFeatured from '../components/CaseStudiesFeatured'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" width="12" height="12" aria-hidden="true">
      <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Placeholder copy until the real project descriptions are written.
const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.'

// The five case studies, in the same order and with the same images as the
// homepage cards. Tags are copied verbatim, in order, from the homepage cards.
const PROJECTS = [
  {
    id: 'cs-01',
    num: '01',
    slug: 'the-anomaly-observatory',
    title: 'The Anomaly Observatory',
    desc: 'The Anomaly Observatory is an immersive VR experience that brings unexplained phenomena to life through spatial exploration and interactive storytelling. Built around a futuristic, lotus-inspired virtual observatory, it acts as a gateway to mysterious events, documented evidence, and competing theories. Users explore anomaly exhibits and transition into dedicated 3D environments before returning to the central Observatory. The project combines UX research, user flows, spatial and interaction design, 3D environment development, and VR prototyping, refined through two rounds of user testing.',
    tags: ['Spatial Design', 'AR/VR', 'UI/UX Design', '3D Modelling', 'Immersive Experience'],
    image: '/case-studies/the-anomaly-observatory.webp',
    layout: 'split',
  },
  {
    id: 'cs-02',
    num: '02',
    slug: 'the-abandoned-gym-after-the-flood',
    title: 'The Abandoned Gym: After the Flood',
    desc: 'The Abandoned Gym: After the Flood reimagines a once-active fitness space as an abandoned world transformed by a devastating flood. Rusted equipment, damaged walls, standing water, broken glass, and overgrown vegetation bring the forgotten environment to life. Through 3D environment modelling, material exploration, lighting, and spatial design, the project creates a cinematic horror experience with a haunting horror abandoned atmosphere. Extended into an immersive VR walkthrough, the project allows users to experience the environment through spatial exploration.',
    tags: ['AR/VR', 'Environment Design', '3D Modelling', 'Spatial Design', 'Product Design'],
    image: '/case-studies/the-abandoned-gym-after-the-flood.webp',
    layout: 'split-reverse',
  },
  {
    id: 'cs-03',
    num: '03',
    slug: 'bharat-sanskriti-website',
    title: 'Bharat Sanskriti Website',
    desc: 'Bharat Sanskriti is an introductory website concept for a visionary future civilization in Dubai, rooted in Indian culture and heritage. The project presents a futuristic ecosystem of cultural experiences, wellness, luxury living, and smart infrastructure through immersive visual storytelling and a contemporary digital experience, introducing the larger vision to potential investors, future residents, and the wider audience.',
    website: 'https://bharatsanskrit.com/',
    tags: ['UI/UX Design', 'Website Design', 'Concept Website', 'Introductory Experience'],
    image: '/case-studies/bharat-sanskriti-website.webp',
    live: 'left',
    layout: 'split',
  },
  {
    id: 'cs-04',
    num: '04',
    slug: 'gloitel-consulting-website-redesign',
    title: 'Gloitel Consulting: Website Redesign',
    desc: "Gloitel Consulting is a complete website redesign that expanded the original 5-page website into nearly 60 pages. The project features a consistent design system, reusable components and their variants, engaging micro-interactions, and animations. While retaining the brand's existing visual identity, the redesign focuses on cohesive layouts, clear visual hierarchy, and consistent grid systems throughout the website.",
    website: 'https://www.gloitel.com/',
    tags: ['UI/UX Design', 'Product Design', 'Website Redesign', 'Interaction Design', 'Micro-interactions'],
    image: '/case-studies/gloitel-consulting-website-redesign.webp',
    live: 'right',
    imageZoom: 'soft',
    layout: 'split-reverse',
  },
  {
    id: 'cs-05',
    num: '05',
    slug: 'speedline-couriers-logistics-dashboard',
    title: 'SpeedLine Couriers Logistics Dashboard',
    desc: 'Speedline Couriers is a route planner-based logistics dashboard designed to streamline delivery operations and optimize route management. The project combines product design and branding with a comprehensive design system, featuring reusable components, detailed variants, and a coded component library documented through Storybook.',
    // TODO: website URL still to come — the button shows but has no link until it's set.
    website: null,
    tags: ['Logistics', 'Dashboard', 'Design System', 'UI/UX Design', 'Route Planner'],
    image: '/case-studies/logistics-dashboard.png',
    layout: 'split',
  },
]

// Featured reel images: the same five assets, in the same order, as the five
// case study cards on the homepage.
const FEATURED_REEL = [
  { id: 'reel-anomaly-observatory', image: '/case-studies/the-anomaly-observatory.webp' },
  { id: 'reel-abandoned-gym', image: '/case-studies/the-abandoned-gym-after-the-flood.webp' },
  { id: 'reel-bharat-sanskriti', image: '/case-studies/bharat-sanskriti-website.webp' },
  { id: 'reel-gloitel-consulting', image: '/case-studies/gloitel-consulting-website-redesign.webp' },
  { id: 'reel-speedline-couriers', image: '/case-studies/logistics-dashboard.png' },
]

const RAIL_SECTIONS = [
  { label: 'The Hero Section', id: 'cs-header' },
  { label: 'Featured Reel', id: 'cs-featured' },
  { label: PROJECTS[0].title, id: PROJECTS[0].id },
  { label: PROJECTS[1].title, id: PROJECTS[1].id },
  { label: PROJECTS[2].title, id: PROJECTS[2].id },
  { label: PROJECTS[3].title, id: PROJECTS[3].id },
  { label: PROJECTS[4].title, id: PROJECTS[4].id },
  { label: 'The Footer', id: 'site-footer' },
]

function CaseMeta({ num, label = 'Case Study' }) {
  return (
    <div className="cs-meta-row">
      <span className="dot" />
      <span className="k">{label} - <b>{num}</b></span>
      <span className="rule" />
    </div>
  )
}

function ProjectCTA({ slug }) {
  return (
    <Button as="a" href={`/case-studies/${slug}`} variant="primary" size="md" iconTrailing={<ArrowIcon />}>
      View Case Study
    </Button>
  )
}

function ProjectTags({ tags }) {
  return (
    <div className="cs-tags">
      {tags.map((t) => <span className="cs-tag" key={t}>{t}</span>)}
    </div>
  )
}

function SplitProject({ project }) {
  const info = (
    <div className="cs-info" key="info">
      <h2 className="cs-info__title">{project.title}</h2>
      <p className="cs-info__desc">{project.desc}</p>
      <ProjectTags tags={project.tags} />
      <div className={'website' in project ? 'cs-info__cta cs-info__cta--pair' : 'cs-info__cta'}>
        <ProjectCTA slug={project.slug} />
        {'website' in project && (
          <Button
            as="a"
            href={project.website || undefined}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="md"
            iconTrailing={<ArrowIcon />}
          >
            Visit the Website
          </Button>
        )}
      </div>
    </div>
  )
  const media = (
    <div className={project.imageZoom === 'soft' ? 'cs-media cs-media--soft' : 'cs-media'} key="media">
      <img src={project.image} alt={project.title} loading="lazy" />
      {project.live && (
        <span className={`cs-live cs-live--${project.live}`}><span className="cs-live__dot" />LIVE</span>
      )}
    </div>
  )

  return (
    <section id={project.id} className="cs-section">
      <CaseMeta num={project.num} />
      <div className="cs-card cs-card--split">
        {project.layout === 'split-reverse' ? [info, media] : [media, info]}
      </div>
    </section>
  )
}

export default function WorkIndex() {
  return (
    <>
      <GrainField />
      <SiteNav />
      <SiteRail sections={RAIL_SECTIONS} />

      <header id="cs-header" className="cs-hero">
        <CaseMeta num="04" label="Featured Work" />
        <h1 className="cs-hero__title">Case Studies</h1>
        <p className="cs-hero__lede">Four projects. One immersive frame.</p>
        <p className="cs-hero__lede cs-hero__lede--dim">A closer look at four projects — how each one was framed, designed, and shipped.</p>
        <div className="cs-hero__cue" aria-hidden="true">
          <span className="k">Scroll to explore</span>
          <span className="cs-hero__cue-rule">
            <span className="cs-hero__cue-dot" />
          </span>
        </div>
      </header>

      <CaseStudiesFeatured projects={FEATURED_REEL} />

      <div className="cs-list">
        {PROJECTS.map((project) => <SplitProject project={project} key={project.id} />)}
      </div>

      <SiteFooter />
    </>
  )
}
