import { useEffect, useRef, useState } from 'react'
import { img, A } from './anomalyData'
import './anomalyOverview.css'

/* SECTION 02 · PROJECT OVERVIEW & CONCEPT
   One idea: a flat screen turns into a spatial world, and the page itself does that as you scroll.
     1  a small greyscale window (the problem) opens into the full-colour Observatory (the concept)
     2  the five design objectives are five slices of one render that assemble into the whole hall
     3  the storytelling film opens last
   All wording comes from the project PDF. Survey graphs, competitors and flows belong to later sections. */

/* the five design objectives, with the descriptions written in the project documentation */
const OBJECTIVES = [
  ['Encourage active exploration', 'Move beyond passive consumption and engage more actively with mysterious cases.'],
  ['Improve comprehension', 'Address the difficulty of understanding complex, abstract or inaccessible phenomena.'],
  ['Support interpretation of uncertainty', 'Help users make sense of cases where evidence is incomplete.'],
  ['Accommodate multiple perspectives', 'Understand conflicting theories and form their own interpretations.'],
  ['Sustain curiosity and engagement', 'Support the desire to pursue unanswered questions.'],
]

export default function AnomalyOverview() {
  const filmRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const v = filmRef.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused) v.pause() }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section className="ao-ov" id="ao-overview" aria-labelledby="ao-ov-h">
      <h2 id="ao-ov-h" className="ao-sr">Project overview and concept</h2>

      <header className="ao-ov-head ao-ov-g">
        <p className="ao-ov-head__l"><span>02</span> Project overview &amp; concept</p>
      </header>

      {/* ============ 1 · the problem opens into the concept ============ */}
      <div className="ao-ov-s1">
        <div className="ao-ov-g ao-ov-s1__top">
          <h3 className="ao-ov-s1__t" data-drift="">We can discuss, research, and watch these mysteries, but we cannot truly <em>experience</em> them.</h3>
          <p className="ao-ov-s1__p">It began with gossip: conversations about unusual cases spark curiosity, then end with one limitation. That became the starting point.</p>
        </div>
        <div className="ao-ov-win" data-win="">
          <div className="ao-ov-win__frame" data-frame="">
            <img src={img('render-front')} alt="The Anomaly Observatory: a pink metallic dome station floating in space" loading="eager" decoding="async" />
            <div className="ao-ov-win__shade" />
          </div>
          <div className="ao-ov-win__cap ao-ov-g" data-cap="">
            <div className="ao-ov-win__capt">
              <p className="ao-ov-k">The Anomaly Observatory</p>
              <h3>An immersive exploration experience that brings mysterious phenomena into a <em>three-dimensional world</em>.</h3>
            </div>
            <dl className="ao-ov-win__capp">
              <div><dt>For</dt><dd>Mystery enthusiasts, VR users and institutions seeking engaging experiences.</dd></div>
              <div><dt>Why VR</dt><dd>Spatial presence, active exploration and interactive storytelling in one virtual environment.</dd></div>
              <div><dt>Outcome</dt><dd>A VR experience for Oculus Quest, plus a website to register, get the APK and send feedback.</dd></div>
            </dl>
          </div>
        </div>
      </div>

      {/* ============ 2 · five objectives: five slices of one render ============ */}
      <div className="ao-ov-s2">
        <div className="ao-ov-g ao-ov-s2__top">
          <p className="ao-ov-k">Five design objectives</p>
          <h3>Five goals the experience had to meet.</h3>
        </div>
        <ol className="ao-ov-slats" data-slats="">
          {OBJECTIVES.map(([t, d], i) => (
            <li className="ao-ov-slat" key={t} data-slat="" style={{ '--i': i, '--bg': `url(${img('render-central')})` }}>
              <span className="ao-ov-slat__img" aria-hidden="true" />
              <div className="ao-ov-slat__tx">
                <b>{String(i + 1).padStart(2, '0')}</b>
                <h4>{t}</h4>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* ============ 4 · the storytelling film ============ */}
      <div className="ao-ov-film">
        <div className="ao-ov-film__top">
          <div>
            <p className="ao-ov-k">Storytelling film · 1:46</p>
            <h3 className="ao-ov-film__t">The whole idea, <em>in under two minutes</em>.</h3>
          </div>
          <p className="ao-ov-film__n">Watch it full screen and at full volume for a better understanding of the project concept.</p>
        </div>
        <div className="ao-ov-film__glow">
          <div className={`ao-ov-film__frame${playing ? ' is-playing' : ''}`} data-film="">
            <video ref={filmRef} src={`${A}/media/storytelling.mp4`} poster={img('poster-story')} preload="metadata" controls playsInline aria-label="The Anomaly Observatory storytelling film" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
            <button type="button" className="ao-ov-film__play" onClick={() => filmRef.current?.play()} aria-label="Play the storytelling film"><i /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
