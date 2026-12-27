import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { KageLandingPage } from '@designcodeio/threeui'
import '@designcodeio/threeui/style.css'
import SiteNav from '../components/SiteNav'

export default function Home() {
  const navigate = useNavigate()
  const location = useLocation()
  const [scroller, setScroller] = useState(null)

  // The homepage scrolls inside its iframe, so the nav listens there: it hides
  // on the way down and comes back on the way up, like on every other page.
  useEffect(() => {
    const frame = document.querySelector('.home-hero iframe')
    if (!frame) return
    const attach = () => {
      try {
        // a new object each time the frame loads a document, so the nav re-attaches
        const view = frame.contentWindow
        if (view?.document?.body) setScroller(view)
      } catch {
        // not readable from here: the nav simply stays in place
      }
    }
    attach()
    frame.addEventListener('load', attach)
    return () => frame.removeEventListener('load', attach)
  }, [])

  // "Get in touch" links point at /#get-in-touch. The section lives inside
  // the homepage iframe, so pass the request in; the iframe also reads the
  // hash itself on first load, in case it isn't listening yet. location.key
  // changes on every click, so a second click scrolls back there again.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (id !== 'get-in-touch') return
    const frame = document.querySelector('.home-hero iframe')
    frame?.contentWindow?.postMessage({ kageScroll: id }, window.location.origin)
  }, [location.key, location.hash])

  useEffect(() => {
    const onMessage = (e) => {
      const route = e.data?.kageNav
      if (typeof route === 'string') navigate(route)

      // External links from inside the sandboxed frame: a popup opened there
      // inherits the sandbox and breaks (Behance, LinkedIn...). Open it from
      // here instead. Same-origin senders only, and http(s) URLs only.
      const url = e.data?.kageOpen
      if (typeof url === 'string' && e.origin === window.location.origin) {
        try {
          const { protocol } = new URL(url)
          if (protocol === 'https:' || protocol === 'http:') {
            window.open(url, '_blank', 'noopener,noreferrer')
          }
        } catch {
          // not a valid URL — ignore
        }
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [navigate])

  return (
    <>
      {/* The Kage iframe no longer draws its own nav — this is the same
          SiteNav every other page uses, overlaid above the 3D scene and
          following the iframe's own scroll. */}
      <SiteNav scroller={scroller} />
      <div className="home-hero">
        <KageLandingPage
          headingFont="onest"
          bodyFont="onest"
          headingWeight="400"
          bodyWeight="300"
          primaryColor="#f6b8d1"
          headingSize={46}
          bodySize={17}
          headingLetterSpacing={-0.012}
        />
      </div>
    </>
  )
}
