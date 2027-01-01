import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import LetsConnect from '../components/LetsConnect'
import SiteRail from '../components/SiteRail'
import Button from '../components/Button'
import GrainField from '../components/GrainField'
import CaseStudiesFeatured from '../components/CaseStudiesFeatured'
import CaseStudiesHero from '../components/CaseStudiesHero'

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
    desc: 'The Anomaly Observatory is a VR experience about unexplained phenomena. It starts in a futuristic, lotus-inspired virtual observatory, where each exhibit holds a mysterious event, the evidence documented around it and the theories that try to explain it. From an exhibit you step into its own 3D environment, then return to the central Observatory. The work covers UX research, user flows, spatial and interaction design, 3D environments and VR prototyping, refined over two rounds of user testing.',
    tags: ['Spatial Design', 'AR/VR', 'UI/UX Design', '3D Modelling', 'Immersive Experience'],
    image: '/case-studies/the-anomaly-observatory.webp',
    layout: 'split',
  },
  {
    id: 'cs-02',
    num: '02',
    slug: 'the-abandoned-gym-after-the-flood',
    title: 'The Abandoned Gym: After the Flood',
    desc: 'The Abandoned Gym: After the Flood imagines a once-active fitness space left abandoned after a devastating flood. Rusted equipment, damaged walls, standing water, broken glass and overgrown plants show what the water left behind. 3D environment modelling, material exploration, lighting and spatial design give it a cinematic horror atmosphere, and a VR walkthrough lets you explore the space yourself.',
    tags: ['AR/VR', 'Environment Design', '3D Modelling', 'Spatial Design', 'Product Design'],
    image: '/case-studies/the-abandoned-gym-after-the-flood.webp',
    layout: 'split-reverse',
  },
  {
    id: 'cs-03',
    num: '03',
    slug: 'bharat-sanskriti-website',
    title: 'Bharat Sanskriti Website',
    desc: 'Bharat Sanskriti is an introductory website concept for a future civilization in Dubai rooted in Indian culture and heritage. The site introduces its cultural experiences, wellness, luxury living and smart infrastructure to potential investors, future residents and the wider public, using large visuals to tell the story.',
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
    desc: "Gloitel Consulting is a full website redesign that grew the original 5-page site into nearly 60 pages. It runs on one design system, with reusable components and their variants, micro-interactions and animations. The brand's visual identity stays the same. What changed is the structure: consistent layouts, a clear visual hierarchy and the same grid on every page.",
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
    desc: 'Speedline Couriers is a logistics dashboard built around a route planner, designed to make delivery operations and route management easier. The project covers product design and branding, plus a design system of reusable components and detailed variants, with a coded component library documented in Storybook.',
    // TODO: website URL still to come — the button shows but has no link until it's set.
    website: null,
    tags: ['Logistics', 'Dashboard', 'Design System', 'UI/UX Design', 'Route Planner'],
    image: '/case-studies/logistics-dashboard.webp',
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
  { id: 'reel-speedline-couriers', image: '/case-studies/logistics-dashboard.webp' },
]

const RAIL_SECTIONS = [
  { label: 'The Hero Section', id: 'cs-header' },
  { label: 'Featured Reel', id: 'cs-featured' },
  { label: PROJECTS[0].title, id: PROJECTS[0].id },
  { label: PROJECTS[1].title, id: PROJECTS[1].id },
  { label: PROJECTS[2].title, id: PROJECTS[2].id },
  { label: PROJECTS[3].title, id: PROJECTS[3].id },
  { label: PROJECTS[4].title, id: PROJECTS[4].id },
  { label: 'Get in Touch', id: 'lets-connect' },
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

      <CaseStudiesHero />

      <CaseStudiesFeatured projects={FEATURED_REEL} />

      <div className="cs-list">
        {PROJECTS.map((project) => <SplitProject project={project} key={project.id} />)}
      </div>

      <LetsConnect num="06" />

      <SiteFooter />
    </>
  )
}
