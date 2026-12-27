import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { initWalkthroughMotion } from './abandonedGymClosingMotion'
import './abandonedGymClosing.css'

/* 05 · VR walkthrough. Her final film (The_Abandoned_Gym_Walkthrough_4K_BallEnding, 3840 × 2160, 1:17, with its sound), whole and uncropped.
   It never starts by itself: it waits on its poster until someone presses play, then it plays with sound and the page around it goes dark.
   Large and sharp screens get the 4K file, phones a 720p one (half the data), the others 1080p. The wording is from page 8 of the project PDF. */
const dir = '/case-studies/the-abandoned-gym'

export default function AbandonedGymWalkthrough() {
  const root = useRef(null), film = useRef(null)
  const [playing, setPlaying] = useState(false)
  useLayoutEffect(() => initWalkthroughMotion(root.current), [])
  /* the sound does not follow the visitor down the page */
  useEffect(() => {
    const v = film.current
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && !document.fullscreenElement && !document.pictureInPictureElement) v.pause() }, { threshold: 0.15 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`ag-cl ag-vr${playing ? ' is-playing' : ''}`} id="ag-walkthrough" aria-labelledby="ag-vr-h" ref={root}>
      <header className="ag-cl__head ag-row">
        <h2 className="ag-ov__k ag-cl__k" id="ag-vr-h"><span>05</span>VR walkthrough experience</h2>
        <h3 className="ag-ov__h ag-cl__title" data-rise="">Through the door, <em>into the flooded gym</em></h3>
        <p className="ag-ov__p ag-cl__lead" data-rise="">A cinematic horror walkthrough of the VR environment, made to be viewed in a Meta Quest headset. It moves through the flooded space as one continuous experience.</p>
      </header>
      <figure className="ag-vr__film">
        <div className="ag-vr__frame">
          <video ref={film} poster={`${dir}/img/end/walkthrough-poster.webp`} width="3840" height="2160" preload="metadata" controls playsInline aria-label="VR walkthrough of The Abandoned Gym: After the Flood"
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={(e) => { setPlaying(false); e.currentTarget.load() }}>
            <source src={`${dir}/media/walkthrough-4k.mp4`} type="video/mp4" media="(min-width: 1100px) and (min-resolution: 1.5dppx), (min-width: 2000px)" />
            <source src={`${dir}/media/walkthrough-720p.mp4`} type="video/mp4" media="(max-width: 500px), (max-height: 500px) and (pointer: coarse)" />
            <source src={`${dir}/media/walkthrough-1080p.mp4`} type="video/mp4" />
          </video>
          {!playing && <button type="button" className="ag-vr__play" onClick={() => film.current.play().catch(() => {})} aria-label="Play the VR walkthrough"><i /></button>}
        </div>
        <figcaption><span className="ag-ov__k">Final walkthrough film</span>With sound. Contains flickering glitch effects.</figcaption>
      </figure>
    </section>
  )
}
